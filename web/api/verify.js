function buildPrompt(checklist, prompt) {
  const items = checklist.map((q, i) => `${i + 1}. ${q}`).join("\n");
  const ctx = prompt ? `Original prompt: ${prompt}\n` : "";
  return `You are a strict visual QA verifier.\n${ctx}Answer every yes/no check for the image strictly truthfully:\n${items}\nReturn ONLY valid JSON: {"checks": [{"question": "...", "passed": true, "reason": "short evidence"}], "fix_hint": "concrete 1-sentence fix if any check failed, else empty string"}`;
}

function parseChecklist(rawText, checklist, threshold = 1.0, attempt = 1, maxRetries = 3) {
  const cleaned = String(rawText || "").trim().replace(/^```(?:json)?\s*|\s*```$/gi, "");
  const m = cleaned.match(/\{[\s\S]*\}/);
  const data = JSON.parse(m ? m[0] : cleaned);
  const raw = Array.isArray(data.checks) ? data.checks : [];
  const checks = checklist.map((q, i) => {
    const it = raw[i] && typeof raw[i] === "object" ? raw[i] : {};
    return { question: q, passed: Boolean(it.passed), reason: String(it.reason || "").trim() };
  });
  const passed_count = checks.filter((c) => c.passed).length;
  const pass_rate = Number((passed_count / Math.max(1, checks.length)).toFixed(4));
  const passed = pass_rate >= Number(threshold);
  const action = passed ? "done" : (attempt >= maxRetries ? "stop" : "retry");
  return { status: "ok", passed, pass_rate, passed_count, total_count: checks.length, action, fix_hint: passed ? "" : String(data.fix_hint || "").trim(), checks };
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const t0 = Date.now();
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const { provider = "openai", model, api_key, base_url, prompt, checklist = [], threshold = 1.0, attempt = 1, max_retries = 3, image_data_url } = body;
    if (!api_key) return res.status(400).json({ error: "Missing VLM verifier API key" });
    const items = (Array.isArray(checklist) ? checklist : []).map((s) => String(s).trim()).filter(Boolean);
    if (!items.length) return res.status(400).json({ error: "Provide at least one yes/no checklist question" });
    const [hdr, b64] = String(image_data_url || "").split(",", 2);
    const mime = (hdr.match(/data:([^;]+)/) || [])[1] || "image/jpeg";
    const textPrompt = buildPrompt(items, prompt);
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

    const parsed = parseChecklist(rawReply, items, threshold, attempt, max_retries);
    return res.status(200).json({ ...parsed, provider, model: usedModel, latency_s: Number(((Date.now() - t0) / 1000).toFixed(3)) });
  } catch (err) {
    return res.status(400).json({ error: err?.message || String(err) });
  }
}
