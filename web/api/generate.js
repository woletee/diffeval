const PRICES = [
  ["gpt-image-2.6-sunburst", 0.045], ["gpt-image-2.6-flare", 0.03],
  ["gpt-image-2.5-sunburst", 0.045], ["gpt-image-2.5-flare", 0.03], ["gpt-image-2", 0.04],
  ["gpt-image-1-mini", 0.015], ["gpt-image-1.5", 0.042], ["gpt-image-1", 0.04],
  ["gemini-nano-banana-3", 0.045], ["gemini-nano-banana-2", 0.035], ["gemini-3.1-flash-image", 0.025],
  ["gemini-3-pro-image", 0.05], ["imagen-4", 0.04], ["gemini-2.5-flash-image", 0.039],
  ["flux-2-max", 0.06], ["flux-2-pro", 0.04], ["flux-2-flex", 0.04], ["flux-2-klein", 0.015],
  ["flux-pro-1.1-ultra", 0.06], ["flux-pro-1.1", 0.04], ["flux-kontext-pro", 0.04],
  ["v_3", 0.06], ["recraftv3", 0.04],
];
const DEFAULTS = { openai: 0.04, google: 0.04, bfl: 0.04, ideogram: 0.06, recraft: 0.04, fal: 0.035, replicate: 0.04 };

function estimateCost(backend, model, override) {
  if (override != null && override !== "") return Number(override);
  const low = String(model || "").toLowerCase();
  for (const [prefix, price] of PRICES) if (low.includes(prefix)) return price;
  return DEFAULTS[backend] ?? 0.04;
}

function aspectRatio(w, h) {
  const ratios = [["1:1", 1], ["16:9", 16 / 9], ["9:16", 9 / 16], ["4:3", 4 / 3], ["3:4", 3 / 4], ["3:2", 1.5], ["2:3", 2 / 3]];
  const t = w / Math.max(h, 1);
  return ratios.reduce((a, b) => (Math.abs(b[1] - t) < Math.abs(a[1] - t) ? b : a))[0];
}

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
  if (!res.ok) throw new Error(`Failed downloading image (${res.status})`);
  const mime = res.headers.get("content-type") || "image/png";
  const b64 = Buffer.from(await res.arrayBuffer()).toString("base64");
  return `data:${mime};base64,${b64}`;
}

async function pollUntil(fn, isDone, isFailed, intervalMs = 1000, timeoutMs = 52000) {
  const deadline = Date.now() + timeoutMs;
  while (true) {
    const data = await fn();
    if (isDone(data)) return data;
    const err = isFailed(data);
    if (err) throw new Error(typeof err === "string" ? err : JSON.stringify(err));
    if (Date.now() >= deadline) throw new Error("Timed out waiting for async generation");
    await new Promise((r) => setTimeout(r, intervalMs));
  }
}

async function callProvider({ backend, model, prompt, negative_prompt, width = 1024, height = 1024, seed = 0, api_key, quality, style, steps, guidance }) {
  if (!api_key) throw new Error(`Missing BYO API key for ${backend}. Add it in API Keys.`);
  if (backend === "openai") {
    const m = model || "gpt-image-2.6-flare";
    const body = { model: m, prompt, n: 1, size: openaiSize(width, height) };
    if (quality) body.quality = quality;
    if (m.toLowerCase().includes("dall-e")) body.response_format = "b64_json";
    else { body.output_format = "jpeg"; body.output_compression = 88; }
    const data = await fetchJson("https://api.openai.com/v1/images/generations", {
      method: "POST", headers: { Authorization: `Bearer ${api_key}`, "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    const item = data.data?.[0] || {};
    const mime = m.toLowerCase().includes("dall-e") ? "image/png" : "image/jpeg";
    return item.b64_json ? `data:${mime};base64,${item.b64_json}` : await urlToDataUrl(item.url);
  }
  if (backend === "google") {
    const m = model || "gemini-3.1-flash-image";
    const headers = { "x-goog-api-key": api_key, "Content-Type": "application/json" };
    if (m.toLowerCase().includes("imagen")) {
      const data = await fetchJson(`https://generativelanguage.googleapis.com/v1beta/models/${m}:predict`, {
        method: "POST", headers, body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1, aspectRatio: aspectRatio(width, height) } }),
      });
      const b64 = data.predictions?.[0]?.bytesBase64Encoded;
      if (!b64) throw new Error("Google Imagen returned no image");
      return `data:image/png;base64,${b64}`;
    }
    const data = await fetchJson(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
      method: "POST", headers, body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ["TEXT", "IMAGE"] } }),
    });
    for (const c of data.candidates || []) {
      for (const p of c.content?.parts || []) {
        const inl = p.inlineData || p.inline_data;
        if (inl?.data) return `data:${inl.mimeType || "image/png"};base64,${inl.data}`;
      }
    }
    throw new Error("Gemini Image returned no inline image data");
  }
  if (backend === "bfl") {
    const m = model || "flux-2-pro";
    const headers = { "x-key": api_key, "Content-Type": "application/json" };
    const body = { prompt, width, height, seed };
    if (steps != null) body.steps = Number(steps);
    if (guidance != null) body.guidance = Number(guidance);
    const sub = await fetchJson(`https://api.bfl.ai/v1/${m}`, { method: "POST", headers, body: JSON.stringify(body) });
    const pollUrl = sub.polling_url || `https://api.bfl.ai/v1/get_result?id=${sub.id}`;
    const done = await pollUntil(() => fetchJson(pollUrl, { headers: { "x-key": api_key } }), (d) => d.status === "Ready", (d) => ["Error", "Failed", "Content Moderated", "Request Moderated"].includes(d.status) ? d : null);
    return await urlToDataUrl(done.result.sample);
  }
  if (backend === "ideogram") {
    const m = model || "V_3";
    const ratio = aspectRatio(width, height);
    const isV3 = m.toUpperCase().startsWith("V_3") || m.includes("3");
    const url = isV3 ? "https://api.ideogram.ai/v1/ideogram-v3/generate" : "https://api.ideogram.ai/generate";
    const body = isV3
      ? { prompt, aspect_ratio: ratio.replace(":", "x"), seed, ...(style ? { style_type: style } : {}), ...(negative_prompt ? { negative_prompt } : {}) }
      : { image_request: { prompt, model: m, aspect_ratio: `ASPECT_${ratio.replace(":", "_")}`, seed } };
    const data = await fetchJson(url, { method: "POST", headers: { "Api-Key": api_key, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    return await urlToDataUrl(data.data[0].url);
  }
  if (backend === "recraft") {
    const body = { prompt, model: model || "recraftv3", size: `${width}x${height}`, response_format: "b64_json", ...(style ? { style } : {}), ...(negative_prompt ? { negative_prompt } : {}) };
    const data = await fetchJson("https://external.api.recraft.ai/v1/images/generations", {
      method: "POST", headers: { Authorization: `Bearer ${api_key}`, "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    const item = data.data?.[0] || {};
    return item.b64_json ? `data:image/png;base64,${item.b64_json}` : await urlToDataUrl(item.url);
  }
  if (backend === "fal") {
    const m = (model || "fal-ai/flux-pro/v1.1").replace(/^\/+/, "");
    const body = { prompt, image_size: { width, height }, seed, num_images: 1, ...(steps != null ? { num_inference_steps: Number(steps) } : {}), ...(guidance != null ? { guidance_scale: Number(guidance) } : {}), ...(negative_prompt ? { negative_prompt } : {}) };
    const data = await fetchJson(`https://fal.run/${m}`, { method: "POST", headers: { Authorization: `Key ${api_key}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const img = data.images?.[0] || data.image;
    return await urlToDataUrl(typeof img === "string" ? img : img.url);
  }
  if (backend === "replicate") {
    const m = model || "black-forest-labs/flux-1.1-pro";
    const inp = { prompt, width, height, seed, ...(steps != null ? { num_inference_steps: Number(steps) } : {}), ...(guidance != null ? { guidance: Number(guidance) } : {}), ...(negative_prompt ? { negative_prompt } : {}) };
    const isVer = m.includes(":");
    const url = isVer ? "https://api.replicate.com/v1/predictions" : `https://api.replicate.com/v1/models/${m}/predictions`;
    const body = isVer ? { version: m.split(":")[1], input: inp } : { input: inp };
    let pred = await fetchJson(url, { method: "POST", headers: { Authorization: `Bearer ${api_key}`, "Content-Type": "application/json", Prefer: "wait=50" }, body: JSON.stringify(body) });
    if (pred.status !== "succeeded") {
      const getUrl = pred.urls?.get || `https://api.replicate.com/v1/predictions/${pred.id}`;
      pred = await pollUntil(() => fetchJson(getUrl, { headers: { Authorization: `Bearer ${api_key}` } }), (d) => d.status === "succeeded", (d) => ["failed", "canceled"].includes(d.status) ? d.error || d : null);
    }
    const out = Array.isArray(pred.output) ? pred.output[0] : pred.output;
    return await urlToDataUrl(out);
  }
  throw new Error(`Unsupported cloud backend "${backend}". Local ComfyUI/Diffusers require running "diffeval ui" locally.`);
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const t0 = Date.now();
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const image_data_url = await callProvider(body);
    const latency_s = Number(((Date.now() - t0) / 1000).toFixed(3));
    const cost_usd = estimateCost(body.backend, body.model, body.cost_per_image);
    return res.status(200).json({ image_data_url, latency_s, cost_usd });
  } catch (err) {
    return res.status(400).json({ error: err?.message || String(err) });
  }
}
