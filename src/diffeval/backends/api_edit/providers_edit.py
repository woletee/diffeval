"""Provider-specific edit calls for Google Gemini Edit, BFL Kontext, fal.ai, and Replicate."""

from diffeval.backends.api.decode import decode_image
from diffeval.backends.api.http import request_json
from diffeval.backends.api.poll import poll_until


def call_google_edit(prompt: str, b64: str, model: str, api_key: str, timeout: float):
    body = {"contents": [{"parts": [{"text": prompt}, {"inlineData": {"mimeType": "image/png", "data": b64}}]}], "generationConfig": {"responseModalities": ["TEXT", "IMAGE"]}}
    data = request_json(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent", "POST", {"x-goog-api-key": api_key}, body, timeout=timeout)
    parts = [p for c in data.get("candidates") or [] for p in c.get("content", {}).get("parts") or []]
    b64_out = next(((p.get("inlineData") or p.get("inline_data") or {}).get("data") for p in parts if (p.get("inlineData") or p.get("inline_data") or {}).get("data")), None)
    return decode_image(b64=b64_out)


def call_bfl_edit(req, b64: str, model: str, api_key: str, timeout: float):
    sub = request_json(f"https://api.bfl.ai/v1/{model}", "POST", {"x-key": api_key}, {"prompt": req.prompt, "input_image": b64, "seed": req.seed}, timeout=timeout)
    poll_url = sub.get("polling_url") or f"https://api.bfl.ai/v1/get_result?id={sub['id']}"
    done = poll_until(lambda: request_json(poll_url, "GET", {"x-key": api_key}, timeout=timeout), lambda d: d.get("status") == "Ready", lambda d: d if d.get("status") in {"Error", "Failed"} else None, timeout=timeout)
    return decode_image(url=(done.get("result") or {}).get("sample"), timeout=timeout)
