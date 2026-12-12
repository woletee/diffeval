"""Generate one image via fal.ai synchronous endpoint."""

from diffeval.backends.api.decode import decode_image
from diffeval.backends.api.http import request_json


def call_fal(req, config: dict, api_key: str):
    body = {"prompt": req.prompt, "image_size": {"width": req.width, "height": req.height}, "seed": req.seed, "num_images": 1}
    if config.get("steps") is not None:
        body["num_inference_steps"] = int(config["steps"])
    if config.get("guidance") is not None:
        body["guidance_scale"] = float(config["guidance"])
    if req.negative_prompt:
        body["negative_prompt"] = req.negative_prompt
    url = f"{config['base_url']}/{config['pipeline'].lstrip('/')}"
    data = request_json(url, "POST", {"Authorization": f"Key {api_key}"}, body, timeout=config["timeout"])
    img = (data.get("images") or [data.get("image") or {}])[0]
    return decode_image(url=img.get("url") if isinstance(img, dict) else img, timeout=config["timeout"])
