"""fal.ai and Replicate cloud image editing calls."""

from diffeval.backends.api.decode import decode_image
from diffeval.backends.api.http import request_json


def call_fal_edit(req, data_uri: str, model: str, api_key: str, timeout: float):
    data = request_json(f"https://fal.run/{model.lstrip('/')}", "POST", {"Authorization": f"Key {api_key}"}, {"prompt": req.prompt, "image_url": data_uri, "seed": req.seed}, timeout=timeout)
    img = (data.get("images") or [data.get("image") or {}])[0]
    return decode_image(url=img.get("url") if isinstance(img, dict) else img, timeout=timeout)


def call_replicate_edit(req, data_uri: str, model: str, api_key: str, timeout: float):
    pred = request_json(f"https://api.replicate.com/v1/models/{model}/predictions", "POST", {"Authorization": f"Bearer {api_key}", "Prefer": "wait=60"}, {"input": {"prompt": req.prompt, "input_image": data_uri, "seed": req.seed}}, timeout=timeout)
    out = pred.get("output")
    return decode_image(url=out[0] if isinstance(out, list) else out, timeout=timeout)
