"""Call OpenAI, Google Gemini, or Anthropic Vision APIs using stdlib HTTP."""

from diffeval.backends.api.http import request_json


def call_vlm(cfg: dict, text: str, mime: str, b64: str) -> str:
    prov, model, base, key = cfg["provider"], cfg["model"], cfg["base_url"], cfg["api_key"]
    if prov == "google":
        body = {"contents": [{"parts": [{"text": text}, {"inlineData": {"mimeType": mime, "data": b64}}]}], "generationConfig": {"temperature": 0.0, "responseMimeType": "application/json"}}
        data = request_json(f"{base}/models/{model}:generateContent", "POST", {"x-goog-api-key": key}, body)
        return (data.get("candidates") or [{}])[0].get("content", {}).get("parts", [{}])[0].get("text", "")
    if prov == "anthropic":
        body = {"model": model, "max_tokens": 512, "temperature": 0.0, "messages": [{"role": "user", "content": [{"type": "image", "source": {"type": "base64", "media_type": mime, "data": b64}}, {"type": "text", "text": text}]}]}
        data = request_json(f"{base}/messages", "POST", {"x-api-key": key, "anthropic-version": "2023-06-01"}, body)
        return (data.get("content") or [{}])[0].get("text", "")
    body = {"model": model, "temperature": 0.0, "messages": [{"role": "user", "content": [{"type": "text", "text": text}, {"type": "image_url", "image_url": {"url": f"data:{mime};base64,{b64}"}}]}]}
    data = request_json(f"{base}/chat/completions", "POST", {"Authorization": f"Bearer {key}"}, body)
    return (data.get("choices") or [{}])[0].get("message", {}).get("content", "")
