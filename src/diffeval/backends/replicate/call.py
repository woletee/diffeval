"""Generate one image via Replicate Predictions API (Prefer: wait + poll)."""

from diffeval.backends.api.decode import decode_image
from diffeval.backends.api.http import request_json
from diffeval.backends.api.poll import poll_until


def _inp(req, cfg: dict) -> dict:
    extras = {k: v for k, v in (("num_inference_steps", cfg.get("steps")), ("guidance", cfg.get("guidance")), ("negative_prompt", req.negative_prompt)) if v is not None}
    return {"prompt": req.prompt, "width": req.width, "height": req.height, "seed": req.seed, **extras}


def call_replicate(req, config: dict, api_key: str):
    model, hdrs = config["pipeline"], {"Authorization": f"Bearer {api_key}", "Prefer": "wait=60"}
    url, body = (f"{config['base_url']}/predictions", {"version": model.split(":", 1)[1], "input": _inp(req, config)}) if ":" in model else (f"{config['base_url']}/models/{model}/predictions", {"input": _inp(req, config)})
    pred = request_json(url, "POST", hdrs, body, timeout=config["timeout"])
    if pred.get("status") != "succeeded":
        get_url = (pred.get("urls") or {}).get("get") or f"{config['base_url']}/predictions/{pred['id']}"
        pred = poll_until(lambda: request_json(get_url, "GET", {"Authorization": f"Bearer {api_key}"}, timeout=config["timeout"]), lambda d: d.get("status") == "succeeded", lambda d: d.get("error") or d if d.get("status") in {"failed", "canceled"} else None, timeout=config["timeout"])
    out = pred.get("output")
    return decode_image(url=out[0] if isinstance(out, list) else out, timeout=config["timeout"])
