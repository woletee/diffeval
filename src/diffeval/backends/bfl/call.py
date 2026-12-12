"""Generate one image via Black Forest Labs async API (FLUX)."""

from diffeval.backends.api.decode import decode_image
from diffeval.backends.api.http import request_json
from diffeval.backends.api.poll import poll_until

_FAIL = {"Error", "Failed", "Content Moderated", "Request Moderated", "Task not found"}


def call_bfl(req, config: dict, api_key: str):
    headers = {"x-key": api_key}
    body = {"prompt": req.prompt, "width": req.width, "height": req.height, "seed": req.seed}
    if config.get("steps") is not None:
        body["steps"] = int(config["steps"])
    if config.get("guidance") is not None:
        body["guidance"] = float(config["guidance"])
    submit = request_json(f"{config['base_url']}/{config['pipeline']}", "POST", headers, body, timeout=config["timeout"])
    poll_url = submit.get("polling_url") or f"{config['base_url']}/get_result?id={submit['id']}"
    done = poll_until(lambda: request_json(poll_url, "GET", headers, timeout=config["timeout"]), lambda d: d.get("status") == "Ready", lambda d: d if d.get("status") in _FAIL else None, timeout=config["timeout"])
    return decode_image(url=(done.get("result") or {}).get("sample"), timeout=config["timeout"])
