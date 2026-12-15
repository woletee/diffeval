const PRICES = [
  ["gpt-image-2.6-sunburst", 0.045], ["gpt-image-2.6-flare", 0.03],
  ["gpt-image-2.5-sunburst", 0.045], ["gpt-image-2.5-flare", 0.03], ["gpt-image-2", 0.04],
  ["gpt-image-1-mini", 0.015], ["gpt-image-1.5", 0.042], ["gpt-image-1", 0.04],
  ["gemini-nano-banana-3", 0.045], ["gemini-nano-banana-2", 0.035], ["gemini-3.1-flash-image", 0.025],
  ["gemini-3-pro-image", 0.05], ["imagen-4", 0.04], ["gemini-2.5-flash-image", 0.039],
  ["flux-2-klein-4b", 0.01], ["flux-2-klein", 0.015], ["flux-2-max", 0.06], ["flux-2-pro", 0.04], ["flux-2-flex", 0.04],
  ["flux/schnell", 0.003], ["flux-pro-1.1-ultra", 0.06], ["flux-pro-1.1", 0.04], ["flux-kontext-pro", 0.04],
  ["v_3", 0.06], ["recraftv3", 0.04],
];
const DEFAULTS = { openai: 0.04, google: 0.035, bfl: 0.04, ideogram: 0.06, recraft: 0.04, fal: 0.03, replicate: 0.04 };

function estimateCost(backend, model, override, speed) {
  if (override != null && override !== "") return Number(override);
  const low = String(model || "").toLowerCase();
  let base = DEFAULTS[backend] ?? 0.04;
  for (const [prefix, price] of PRICES) { if (low.includes(prefix)) { base = price; break; } }
  if (backend === "openai" && !low.includes("dall-e")) {
    if (speed === "fast") return Number((base * 0.4).toFixed(4));
    if (speed === "hq") return Number((base * 1.8).toFixed(4));
  }
  return base;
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

function openaiQuality(model, quality, speed) {
  if (quality) return quality;
  const isDalle = model.toLowerCase().includes("dall-e");
  if (isDalle) return speed === "hq" ? "hd" : "standard";
  if (speed === "fast") return "low";
  if (speed === "hq") return "high";
  return "medium";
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

async function pollUntil(fn, isDone, isFailed, timeoutMs = 52000) {
  const deadline = Date.now() + timeoutMs;
  let step = 0;
  while (true) {
    const data = await fn();
    if (isDone(data)) return data;
    const err = isFailed(data);
    if (err) throw new Error(typeof err === "string" ? err : JSON.stringify(err));
    if (Date.now() >= deadline) throw new Error("Timed out waiting for async generation");
    const delay = step < 10 ? 300 : step < 25 ? 550 : 900;
    step++;
    await new Promise((r) => setTimeout(r, delay));
  }
}

async function streamOpenAI(body, res, t0) {
  const { model, prompt, width = 1024, height = 1024, api_key, quality, speed = "fast", cost_per_image } = body;
  const m = model || "gpt-image-2.6-flare";
  const q = openaiQuality(m, quality, speed);
  const comp = speed === "fast" ? 78 : speed === "hq" ? 92 : 85;
  const payload = {
    model: m, prompt, n: 1, size: openaiSize(width, height),
    quality: q, output_format: "jpeg", output_compression: comp,
    stream: true, partial_images: speed === "fast" ? 1 : 2,
  };
  const upstream = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: { Authorization: `Bearer ${api_key}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const ctype = upstream.headers.get("content-type") || "";
  if (!upstream.ok) {
    const txt = await upstream.text();
    if ((upstream.status === 400 || upstream.status === 403) && /stream|partial_images|verif/i.test(txt)) return false;
    throw new Error(`HTTP ${upstream.status}: ${txt.slice(0, 320)}`);
  }
  if (!ctype.includes("text/event-stream") || !upstream.body) {
    const data = await upstream.json();
    const item = data.data?.[0] || {};
    const img = item.b64_json ? `data:image/jpeg;base64,${item.b64_json}` : await urlToDataUrl(item.url);
    const latency_s = Number(((Date.now() - t0) / 1000).toFixed(3));
    res.status(200).json({ image_data_url: img, latency_s, cost_usd: estimateCost("openai", m, cost_per_image, speed) });
    return true;
  }

  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  const reader = upstream.body.getReader();
  const dec = new TextDecoder();
  let buf = "";
  let finalSent = false;
  let lastB64 = null;

  const emit = (ev, obj) => { res.write(`event: ${ev}\ndata: ${JSON.stringify(obj)}\n\n`); };

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const blocks = buf.split("\n\n");
      buf = blocks.pop() || "";
      for (const blk of blocks) {
        let dataLine = "";
        for (const line of blk.split("\n")) {
          if (line.startsWith("data:")) dataLine += line.slice(5).trim();
        }
        if (!dataLine || dataLine === "[DONE]") continue;
        let ev;
        try { ev = JSON.parse(dataLine); } catch { continue; }
        const type = ev.type || "";
        if (ev.b64_json) {
          lastB64 = ev.b64_json;
          const mime = ev.output_format === "png" ? "image/png" : ev.output_format === "webp" ? "image/webp" : "image/jpeg";
          const dataUrl = `data:${mime};base64,${ev.b64_json}`;
          const latency_s = Number(((Date.now() - t0) / 1000).toFixed(3));
          if (type.includes("partial")) {
            emit("partial", { image_data_url: dataUrl, index: ev.partial_image_index ?? 0, latency_s });
          } else if (type.includes("completed")) {
            finalSent = true;
            emit("done", { image_data_url: dataUrl, latency_s, cost_usd: estimateCost("openai", m, cost_per_image, speed) });
          }
        }
      }
    }
    if (!finalSent && lastB64) {
      const latency_s = Number(((Date.now() - t0) / 1000).toFixed(3));
      emit("done", { image_data_url: `data:image/jpeg;base64,${lastB64}`, latency_s, cost_usd: estimateCost("openai", m, cost_per_image, speed) });
    } else if (!finalSent) {
      emit("error", { error: "OpenAI stream ended without image data" });
    }
  } catch (err) {
    emit("error", { error: err?.message || String(err) });
  } finally {
    res.end();
  }
  return true;
}

async function callProvider({ backend, model, prompt, negative_prompt, width = 1024, height = 1024, seed = 0, api_key, quality, speed = "fast", style, steps, guidance }) {
  if (!api_key) throw new Error(`Missing BYO API key for ${backend}. Add it in API Keys.`);
  if (backend === "openai") {
    const m = model || "gpt-image-2.6-flare";
    const isDalle = m.toLowerCase().includes("dall-e");
    const body = { model: m, prompt, n: 1, size: openaiSize(width, height), quality: openaiQuality(m, quality, speed) };
    if (isDalle) body.response_format = "b64_json";
    else { body.output_format = "jpeg"; body.output_compression = speed === "fast" ? 78 : speed === "hq" ? 92 : 85; }
    const data = await fetchJson("https://api.openai.com/v1/images/generations", {
      method: "POST", headers: { Authorization: `Bearer ${api_key}`, "Content-Type": "application/json" }, body: JSON.stringify(body),
    });
    const item = data.data?.[0] || {};
    const mime = isDalle ? "image/png" : "image/jpeg";
    return item.b64_json ? `data:${mime};base64,${item.b64_json}` : await urlToDataUrl(item.url);
  }
  if (backend === "google") {
    const m = model || "gemini-3.1-flash-image";
    const headers = { "x-goog-api-key": api_key, "Content-Type": "application/json" };
    if (m.toLowerCase().includes("imagen")) {
      const data = await fetchJson(`https://generativelanguage.googleapis.com/v1beta/models/${m}:predict`, {
        method: "POST", headers, body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1, aspectRatio: aspectRatio(width, height), outputOptions: { mimeType: "image/jpeg" } } }),
      });
      const b64 = data.predictions?.[0]?.bytesBase64Encoded;
      if (!b64) throw new Error("Google Imagen returned no image");
      return `data:image/jpeg;base64,${b64}`;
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
    const body = { prompt, width, height, seed, output_format: "jpeg" };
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
    const rendering_speed = speed === "fast" ? "TURBO" : speed === "hq" ? "QUALITY" : "DEFAULT";
    const body = isV3
      ? { prompt, aspect_ratio: ratio.replace(":", "x"), seed, rendering_speed, ...(style ? { style_type: style } : {}), ...(negative_prompt ? { negative_prompt } : {}) }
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
    const m = (model || "fal-ai/flux/schnell").replace(/^\/+/, "");
    const fastSteps = steps != null ? Number(steps) : (speed === "fast" && m.includes("schnell") ? 4 : undefined);
    const body = { prompt, image_size: { width, height }, seed, num_images: 1, output_format: "jpeg", ...(fastSteps != null ? { num_inference_steps: fastSteps } : {}), ...(guidance != null ? { guidance_scale: Number(guidance) } : {}), ...(negative_prompt ? { negative_prompt } : {}) };
    const data = await fetchJson(`https://fal.run/${m}`, { method: "POST", headers: { Authorization: `Key ${api_key}`, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const img = data.images?.[0] || data.image;
    return await urlToDataUrl(typeof img === "string" ? img : img.url);
  }
  if (backend === "replicate") {
    const m = model || "black-forest-labs/flux-1.1-pro";
    const inp = { prompt, width, height, seed, output_format: "jpg", ...(steps != null ? { num_inference_steps: Number(steps) } : {}), ...(guidance != null ? { guidance: Number(guidance) } : {}), ...(negative_prompt ? { negative_prompt } : {}) };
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
    if (body.stream && body.backend === "openai" && !String(body.model || "").toLowerCase().includes("dall-e") && body.api_key) {
      const handled = await streamOpenAI(body, res, t0);
      if (handled) return;
    }
    const image_data_url = await callProvider(body);
    const latency_s = Number(((Date.now() - t0) / 1000).toFixed(3));
    const cost_usd = estimateCost(body.backend, body.model, body.cost_per_image, body.speed || "fast");
    return res.status(200).json({ image_data_url, latency_s, cost_usd });
  } catch (err) {
    if (res.headersSent) { res.end(); return; }
    return res.status(400).json({ error: err?.message || String(err) });
  }
}
