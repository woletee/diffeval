export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    const { openai_key, google_key } = body;
    const discovered = [];
    const warnings = [];

    if (openai_key) {
      try {
        const r = await fetch("https://api.openai.com/v1/models", { headers: { Authorization: `Bearer ${openai_key}` } });
        if (r.ok) {
          const data = await r.json();
          const imgs = (data.data || [])
            .map((m) => String(m.id || ""))
            .filter((id) => /(gpt-image|chatgpt-image|dall-e|sora)/i.test(id) && !/(audio|tts|realtime|transcribe|embed)/i.test(id))
            .sort()
            .reverse();
          for (const id of imgs) {
            const isVid = /sora/i.test(id);
            const modes = isVid ? ["video"] : /dall-e-2/i.test(id) ? ["t2i", "edit"] : /dall-e-3/i.test(id) ? ["t2i"] : ["t2i", "edit"];
            discovered.push({ id: `live-openai-${id}`, label: id, provider: "OpenAI (live)", backend: "openai", pipeline: id, env: ["OPENAI_API_KEY"], cost: isVid ? 0.4 : 0.04, modes });
          }
        } else {
          const txt = await r.text();
          warnings.push(`OpenAI HTTP ${r.status}: ${txt.slice(0, 140)}`);
        }
      } catch (e) {
        warnings.push(`OpenAI sync failed: ${e?.message || e}`);
      }
    }

    if (google_key) {
      try {
        const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(google_key)}`);
        if (r.ok) {
          const data = await r.json();
          const media = (data.models || [])
            .map((m) => String(m.name || "").replace(/^models\//, ""))
            .filter((id) => /(image|imagen|banana|veo|omni)/i.test(id) && !/embed/i.test(id))
            .sort()
            .reverse();
          for (const id of media) {
            const isVid = /veo|omni/i.test(id);
            const modes = isVid ? ["video"] : /imagen/i.test(id) ? ["t2i"] : ["t2i", "edit"];
            discovered.push({ id: `live-google-${id}`, label: id, provider: "Google (live)", backend: "google", pipeline: id, env: ["GEMINI_API_KEY", "GOOGLE_API_KEY"], cost: isVid ? 0.35 : 0.04, modes });
          }
        } else {
          const txt = await r.text();
          warnings.push(`Google HTTP ${r.status}: ${txt.slice(0, 140)}`);
        }
      } catch (e) {
        warnings.push(`Google sync failed: ${e?.message || e}`);
      }
    }

    return res.status(200).json({ models: discovered, warnings });
  } catch (err) {
    return res.status(400).json({ error: err?.message || String(err) });
  }
}
