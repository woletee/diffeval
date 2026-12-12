function buildPrompt(prompt, criteria, brief) {
  const lines = criteria.map((c) => `- ${c}: score 1=poor to 5=excellent (or null ONLY if strictly N/A, e.g. text_rendering when no text is requested)`).join("\n");
  const keys = criteria.map((c) => `"${c}": 1..5 or null`).join(", ");
  const extra = brief ? `\nBrand / style brief: ${brief}\n` : "\n";
  return `You are an impartial visual evaluation judge. Score the generated image against the prompt.\nPrompt: ${prompt}${extra}Criteria:\n${lines}\nReturn ONLY valid JSON: {"scores": {${keys}}, "rationale": "concise 1-sentence justification"}`;
}

function parseJudge(rawText, criteria) {
  const cleaned = String(rawText || "").trim().replace(/^```(?:json)?\s*|\s*```$/gi, "");
  const m = cleaned.match(/\{[\s\S]*\}/);
  const data = JSON.parse(m ? m[0] : cleaned);
  const raw = data.scores && typeof data.scores === "object" ? data.scores : data;
  const norm = {};
  for (const c of criteria) {
    const v = raw[c];
    norm[c] = v == null ? null : Number(((Math.max(1, Math.min(5, Number(v))) - 1) / 4).toFixed(4));
  }
  const vals = Object.values(norm).filter((v) => v != null);
  const overall = vals.length ? Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(4)) : 0;
  return { overall, criteria: norm, rationale: String(data.rationale || "").trim() };
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const t0 = Date.now();
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const { provider = "openai", model, api_key, base_url, prompt, brief, criteria = ["prompt_adherence", "text_rendering", "style_brand"], image_data_url } = body;
    if (!api_key) return res.status(400).json({ error: "Missing VLM judge API key" });
    const [hdr, b64] = String(image_data_url || "").split(",", 2);
    const mime = (hdr.match(/data:([^;]+)/) || [])[1] || "image/png";
    const textPrompt = buildPrompt(prompt, criteria, brief);
    let rawReply = "";
    let usedModel = model;

    if (provider === "google") {
      usedModel = model || "gemini-2.5-flash";
      const url = `${(base_url || "https://generativelanguage.googleapis.com/v1beta").replace(/\/+$/, "")}/models/${usedModel}:generateContent`;
      const r = await fetch(url, {
        method: "POST", headers: { "x-goog-api-key": api_key, "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: textPrompt }, { inlineData: { mimeType: mime, data: b64 } }] }], generationConfig: { temperature: 0, responseMimeType: "application/json" } }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || `Google HTTP ${r.status}`);
      rawReply = d.candidates?.[0]?.content?.parts?.[0]?.text || "";
    } else if (provider === "anthropic") {
      usedModel = model || "claude-sonnet-4-20250514";
      const url = `${(base_url || "https://api.anthropic.com/v1").replace(/\/+$/, "")}/messages`;
      const r = await fetch(url, {
        method: "POST", headers: { "x-api-key": api_key, "anthropic-version": "2023-06-01", "Content-Type": "application/json" },
        body: JSON.stringify({ model: usedModel, max_tokens: 512, temperature: 0, messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: mime, data: b64 } }, { type: "text", text: textPrompt }] }] }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || `Anthropic HTTP ${r.status}`);
      rawReply = d.content?.[0]?.text || "";
    } else {
      usedModel = model || "gpt-4o-mini";
      const url = `${(base_url || "https://api.openai.com/v1").replace(/\/+$/, "")}/chat/completions`;
      const r = await fetch(url, {
        method: "POST", headers: { Authorization: `Bearer ${api_key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: usedModel, temperature: 0, messages: [{ role: "user", content: [{ type: "text", text: textPrompt }, { type: "image_url", image_url: { url: image_data_url } }] }] }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error?.message || `OpenAI HTTP ${r.status}`);
      rawReply = d.choices?.[0]?.message?.content || "";
    }

    const parsed = parseJudge(rawReply, criteria);
    return res.status(200).json({ ...parsed, provider, model: usedModel, latency_s: Number(((Date.now() - t0) / 1000).toFixed(3)) });
  } catch (err) {
    return res.status(400).json({ error: err?.message || String(err) });
  }
}
