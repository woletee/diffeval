const VIDEO_COSTS = { google: 0.35, fal: 0.25, replicate: 0.28 };

async function fetchJson(url, opts = {}) {
  const res = await fetch(url, opts);
  const text = await res.text();
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 320)}`);
  return text.trim() ? JSON.parse(text) : {};
}

async function startVideo({ backend, model, prompt, aspect_ratio = "16:9", duration = 5, api_key }) {
  if (!api_key) throw new Error(`Missing BYO API key for ${backend}. Add it in API Keys.`);
  if (backend === "google") {
    const m = model || "veo-3.1-generate-001";
    const data = await fetchJson(`https://generativelanguage.googleapis.com/v1beta/models/${m}:predictLongRunning`, {
      method: "POST",
      headers: { "x-goog-api-key": api_key, "Content-Type": "application/json" },
      body: JSON.stringify({ instances: [{ prompt }], parameters: { aspectRatio: aspect_ratio, durationSeconds: Number(duration) } }),
    });
    return { status: "running", job: { backend, model: m, op_name: data.name } };
  }
  if (backend === "fal") {
    const m = (model || "fal-ai/ltx-video").replace(/^\/+/, "");
    const data = await fetchJson(`https://queue.fal.run/${m}`, {
      method: "POST",
      headers: { Authorization: `Key ${api_key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, aspect_ratio }),
    });
    return { status: "running", job: { backend, model: m, status_url: data.status_url, response_url: data.response_url } };
  }
  if (backend === "replicate") {
    const m = model || "lightricks/ltx-video";
    const pred = await fetchJson(`https://api.replicate.com/v1/models/${m}/predictions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${api_key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ input: { prompt, aspect_ratio } }),
    });
    const get_url = pred.urls?.get || `https://api.replicate.com/v1/predictions/${pred.id}`;
    return { status: "running", job: { backend, model: m, get_url } };
  }
  throw new Error(`Unsupported video backend: ${backend}`);
}

async function pollVideo({ job, api_key, cost_per_image }) {
  if (!job || !api_key) throw new Error("Missing video job or API key");
  const cost = cost_per_image != null ? Number(cost_per_image) : (VIDEO_COSTS[job.backend] ?? 0.25);

  if (job.backend === "google") {
    const op = await fetchJson(`https://generativelanguage.googleapis.com/v1beta/${job.op_name}`, {
      headers: { "x-goog-api-key": api_key },
    });
    if (!op.done) return { status: "running", job };
    if (op.error) throw new Error(op.error.message || JSON.stringify(op.error));
    const uri = op.response?.generateVideoResponse?.generatedSamples?.[0]?.video?.uri
      || op.response?.predictions?.[0]?.videoUri;
    if (!uri) throw new Error("Google Veo completed without a video URI");
    const signedUrl = uri.includes("key=") ? uri : `${uri}${uri.includes("?") ? "&" : "?"}key=${encodeURIComponent(api_key)}`;
    const vidRes = await fetch(signedUrl);
    if (vidRes.ok) {
      const buf = Buffer.from(await vidRes.arrayBuffer());
      if (buf.byteLength < 2_800_000) {
        return { status: "done", video_url: `data:video/mp4;base64,${buf.toString("base64")}`, cost_usd: cost };
      }
    }
    return { status: "done", video_url: signedUrl, cost_usd: cost };
  }
  if (job.backend === "fal") {
    const st = await fetchJson(job.status_url, { headers: { Authorization: `Key ${api_key}` } });
    if (st.status !== "COMPLETED") {
      if (st.status === "FAILED") throw new Error(st.error || "fal video generation failed");
      return { status: "running", job };
    }
    const out = await fetchJson(job.response_url, { headers: { Authorization: `Key ${api_key}` } });
    const url = out.video?.url || out.data?.video?.url || out.videos?.[0]?.url || out.output?.url;
    if (!url) throw new Error("fal completed without a video URL");
    return { status: "done", video_url: url, cost_usd: cost };
  }
  if (job.backend === "replicate") {
    const pred = await fetchJson(job.get_url, { headers: { Authorization: `Bearer ${api_key}` } });
    if (pred.status === "succeeded") {
      const url = Array.isArray(pred.output) ? pred.output[0] : pred.output;
      return { status: "done", video_url: url, cost_usd: cost };
    }
    if (["failed", "canceled"].includes(pred.status)) throw new Error(pred.error || `Replicate ${pred.status}`);
    return { status: "running", job };
  }
  throw new Error(`Unsupported video backend: ${job.backend}`);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const out = body.action === "poll" ? await pollVideo(body) : await startVideo(body);
    return res.status(200).json(out);
  } catch (err) {
    return res.status(400).json({ error: err?.message || String(err) });
  }
}
