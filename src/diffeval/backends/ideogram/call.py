"""Generate one image via Ideogram v3 / v2 API."""

from diffeval.backends.api.aspect import aspect_ratio
from diffeval.backends.api.decode import decode_image
from diffeval.backends.api.http import request_json


def call_ideogram(req, config: dict, api_key: str):
    model = config["pipeline"]
    ratio = aspect_ratio(req.width, req.height, config.get("aspect_ratio"))
    headers = {"Api-Key": api_key}
    if model.upper().startswith("V_3") or "3" in model:
        url = f"{config['base_url']}/v1/ideogram-v3/generate"
        body = {"prompt": req.prompt, "aspect_ratio": ratio.replace(":", "x"), "seed": req.seed}
        if config.get("style"):
            body["style_type"] = config["style"]
        if req.negative_prompt:
            body["negative_prompt"] = req.negative_prompt
    else:
        url = f"{config['base_url']}/generate"
        body = {"image_request": {"prompt": req.prompt, "model": model, "aspect_ratio": f"ASPECT_{ratio.replace(':', '_')}", "seed": req.seed}}
    data = request_json(url, "POST", headers, body, timeout=config["timeout"])
    return decode_image(url=(data.get("data") or [{}])[0].get("url"), timeout=config["timeout"])
