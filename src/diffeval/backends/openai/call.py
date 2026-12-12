"""Generate one image via OpenAI Images API (gpt-image-1 / dall-e-3)."""

from diffeval.backends.api.aspect import openai_size
from diffeval.backends.api.decode import decode_image
from diffeval.backends.api.http import request_json


def call_openai(req, config: dict, api_key: str):
    model = config["pipeline"]
    body = {"model": model, "prompt": req.prompt, "n": 1, "size": openai_size(req.width, req.height)}
    if config.get("quality"):
        body["quality"] = config["quality"]
    if "dall-e" in model.lower():
        body["response_format"] = "b64_json"
    url = f"{config['base_url']}/images/generations"
    headers = {"Authorization": f"Bearer {api_key}"}
    data = request_json(url, "POST", headers, body, timeout=config["timeout"])
    item = (data.get("data") or [{}])[0]
    return decode_image(b64=item.get("b64_json"), url=item.get("url"), timeout=config["timeout"])
