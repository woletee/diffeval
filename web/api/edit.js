const EDIT_COSTS = { openai: 0.042, google: 0.039, bfl: 0.04, fal: 0.04, replicate: 0.04 };

function openaiSize(w, h) {
  const r = w / Math.max(h, 1);
  return r > 1.2 ? "1536x1024" : r < 0.83 ? "1024x1536" : "1024x1024";
}

async function fetchJson(url, opts = {}) {
  const res = await fetch(url, opts);
  const text = await res.text();
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 320)}`);
  return text.trim() ? JSON.parse(text) : {};
}

async function urlToDataUrl(url) {
  if (url.startsWith("data:")) return url;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed downloading edited image (${res.status})`);
  const mime = res.headers.get("content-type") || "image/png";
  const b64 = Buffer.from(await res.arrayBuffer()).toString("base64");
  return `data:${mime};base64,${b64}`;
}

async function pollUntil(fn, isDone, isFailed, timeoutMs = 52000) {
  const deadline = Date.now() + timeoutMs;
  let step = 0;
  while (true) {
    const data = await fn();
    if (isDone(data)) return data;
    const err = isFailed(data);
    if (err) throw new Error(typeof err === "string" ? err : JSON.stringify(err));
    if (Date.now() >= deadline) throw new Error("Timed out waiting for async edit");
    const delay = step < 10 ? 350 : 700;
    step++;
    await new Promise((r) => setTimeout(r, delay));
  }
}

async function callEdit({ backend, model, prompt, input_image_data_url, width = 1024, height = 1024, seed = 0, api_key, speed = "fast" }) {
  if (!api_key) throw new Error(`Missing BYO API key for ${backend}. Add it in API Keys.`);
  if (!input_image_data_url || !input_image_data_url.includes(",")) throw new Error("Upload a source image first.");
  const [hdr, b64] = input_image_data_url.split(",", 2);
  const mime = (hdr.match(/data:([^;]+)/) || [])[1] || "image/png";

  if (backend === "openai") {
    const m = model || "gpt-image-2.6-sunburst";
    const fd = new FormData();
    fd.append("model", m);
    fd.append("prompt", prompt);
    fd.append("size", openaiSize(width, height));
    if (!m.toLowerCase().includes("dall-e")) {
      fd.append("quality", speed === "fast" ? "low" : speed === "hq" ? "high" : "medium");
      fd.append("output_format", "jpeg");
    }
    fd.append("image", new Blob([Buffer.from(b64, "base64")], { type: mime }), "input.png");
    const res = await fetch("https://api.openai.com/v1/images/edits", {
      method: "POST", headers: { Authorization: `Bearer ${api_key}` }, body: fd,
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`OpenAI HTTP ${res.status}: ${text.slice(0, 320)}`);
    const item = JSON.parse(text).data?.[0] || {};
    const outMime = m.toLowerCase().includes("dall-e") ? "image/png" : "image/jpeg";
    return item.b64_json ? `data:${outMime};base64,${item.b64_json}` : await urlToDataUrl(item.url);
  }
  if (backend === "google") {
    const m = model || "gemini-nano-banana-3";
    const data = await fetchJson(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: "POST",
      headers: { "x-goog-api-key": api_key, "Content-Type": "application/json" },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }, { inlineData: { mimeType: mime, data: b64 } }] }], generationConfig: { responseModalities: ["TEXT", "IMAGE"] } }),
    });
    for (const c of data.candidates || []) {
      for (const p of c.content?.parts || []) {
        const inl = p.inlineData || p.inline_data;
        if (inl?.data) return `data:${inl.mimeType || "image/png"};base64,${inl.data}`;
      }
    }
    throw new Error("Gemini Edit returned no image data");
  }
  if (backend === "bfl") {
    const m = model || "flux-2-pro";
    const sub = await fetchJson(`https://api.bfl.ai/v1/${m}`, {
      method: "POST",
      headers: { "x-key": api_key, "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, input_image: b64, seed, output_format: "jpeg" }),
    });
    const pollUrl = sub.polling_url || `https://api.bfl.ai/v1/get_result?id=${sub.id}`;
    const done = await pollUntil(() => fetchJson(pollUrl, { headers: { "x-key": api_key } }), (d) => d.status === "Ready", (d) => ["Error", "Failed", "Content Moderated", "Request Moderated"].includes(d.status) ? d : null);
    return await urlToDataUrl(done.result.sample);
  }
  if (backend === "fal") {
    const m = (model || "fal-ai/flux-pro/kontext").replace(/^\/+/, "");
    const data = await fetchJson(`https://fal.run/${m}`, {
      method: "POST",
      headers: { Authorization: `Key ${api_key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, image_url: input_image_data_url, seed }),
    });
    const img = data.images?.[0] || data.image;
    return await urlToDataUrl(typeof img === "string" ? img : img.url);
  }
  if (backend === "replicate") {
    const m = model || "black-forest-labs/flux-kontext-pro";
    let pred = await fetchJson(`https://api.replicate.com/v1/models/${m}/predictions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${api_key}`, "Content-Type": "application/json", Prefer: "wait=50" },
      body: JSON.stringify({ input: { prompt, input_image: input_image_data_url, seed } }),
    });
    if (pred.status !== "succeeded") {
      const getUrl = pred.urls?.get || `https://api.replicate.com/v1/predictions/${pred.id}`;
      pred = await pollUntil(() => fetchJson(getUrl, { headers: { Authorization: `Bearer ${api_key}` } }), (d) => d.status === "succeeded", (d) => ["failed", "canceled"].includes(d.status) ? d.error || d : null);
    }
    const out = Array.isArray(pred.output) ? pred.output[0] : pred.output;
    return await urlToDataUrl(out);
  }
  throw new Error(`Unsupported edit backend: ${backend}`);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const t0 = Date.now();
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const image_data_url = await callEdit(body);
    const latency_s = Number(((Date.now() - t0) / 1000).toFixed(3));
    const cost_usd = body.cost_per_image != null ? Number(body.cost_per_image) : (EDIT_COSTS[body.backend] ?? 0.04);
    return res.status(200).json({ image_data_url, latency_s, cost_usd });
  } catch (err) {
    return res.status(400).json({ error: err?.message || String(err) });
  }
}
