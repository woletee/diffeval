"""Generate one image via Recraft API."""

from diffeval.backends.api.decode import decode_image
from diffeval.backends.api.http import request_json


def call_recraft(req, config: dict, api_key: str):
    body = {"prompt": req.prompt, "model": config["pipeline"], "size": f"{req.width}x{req.height}", "response_format": "b64_json"}
    if config.get("style"):
        body["style"] = config["style"]
    if req.negative_prompt:
        body["negative_prompt"] = req.negative_prompt
    url = f"{config['base_url']}/images/generations"
    headers = {"Authorization": f"Bearer {api_key}"}
    data = request_json(url, "POST", headers, body, timeout=config["timeout"])
    item = (data.get("data") or [{}])[0]
    return decode_image(b64=item.get("b64_json"), url=item.get("url"), timeout=config["timeout"])
