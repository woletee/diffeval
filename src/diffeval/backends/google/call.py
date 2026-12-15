"""Generate one image via Google Imagen (:predict) or Gemini Image (:generateContent)."""

from diffeval.backends.api.aspect import aspect_ratio
from diffeval.backends.api.decode import decode_image
from diffeval.backends.api.http import request_json


def _gemini_image(data: dict) -> str | None:
    for cand in data.get("candidates") or []:
        for part in cand.get("content", {}).get("parts") or []:
            inline = part.get("inlineData") or part.get("inline_data")
            if inline and inline.get("data"):
                return inline["data"]
    return None


def call_google(req, config: dict, api_key: str):
    model, headers = config["pipeline"], {"x-goog-api-key": api_key}
    if "imagen" in model.lower():
        url = f"{config['base_url']}/models/{model}:predict"
        body = {"instances": [{"prompt": req.prompt}], "parameters": {"sampleCount": 1, "aspectRatio": aspect_ratio(req.width, req.height, config.get("aspect_ratio"))}}
        data = request_json(url, "POST", headers, body, timeout=config["timeout"])
        return decode_image(b64=(data.get("predictions") or [{}])[0].get("bytesBase64Encoded"))
    url = f"{config['base_url']}/models/{model}:generateContent"
    body = {"contents": [{"parts": [{"text": req.prompt}]}], "generationConfig": {"responseModalities": ["TEXT", "IMAGE"]}}
    return decode_image(b64=_gemini_image(request_json(url, "POST", headers, body, timeout=config["timeout"])))
