"""Submit a ComfyUI prompt, poll /history, and fetch the rendered PNG via /view."""

import urllib.parse
import uuid

from diffeval.backends.api.decode import decode_image
from diffeval.backends.api.http import request_json
from diffeval.backends.api.poll import poll_until
from diffeval.backends.comfyui.workflow import build_workflow


def _first_image(history_entry: dict) -> dict | None:
    for node_out in (history_entry.get("outputs") or {}).values():
        images = node_out.get("images") or []
        if images:
            return images[0]
    return None


def call_comfyui(req, config: dict, _api_key):
    base = config["base_url"]
    sub = request_json(f"{base}/prompt", "POST", body={"prompt": build_workflow(req, config), "client_id": uuid.uuid4().hex}, timeout=config["timeout"])
    pid = sub["prompt_id"]
    hist = poll_until(lambda: request_json(f"{base}/history/{pid}", "GET", timeout=config["timeout"]), lambda d: pid in d and _first_image(d[pid]) is not None, lambda d: d[pid].get("status") if pid in d and (d[pid].get("status") or {}).get("status_str") == "error" else None, interval=0.5, timeout=config["timeout"])
    img = _first_image(hist[pid])
    qs = urllib.parse.urlencode({"filename": img["filename"], "subfolder": img.get("subfolder", ""), "type": img.get("type", "output")})
    return decode_image(url=f"{base}/view?{qs}", timeout=config["timeout"])
