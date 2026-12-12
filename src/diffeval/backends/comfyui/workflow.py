"""Load a custom ComfyUI JSON template or build the default txt2img graph."""

import json
from pathlib import Path

from diffeval.backends.comfyui.default_graph import _default_graph


def _sub(node, mapping: dict):
    if isinstance(node, str):
        for key, val in mapping.items():
            if node == f"{{{{{key}}}}}":
                return val
            node = node.replace(f"{{{{{key}}}}}", str(val))
        return node
    if isinstance(node, list):
        return [_sub(item, mapping) for item in node]
    return {k: _sub(v, mapping) for k, v in node.items()} if isinstance(node, dict) else node


def build_workflow(req, config: dict) -> dict:
    if not config.get("workflow"):
        return _default_graph(req, config)
    raw = json.loads(Path(config["workflow"]).read_text(encoding="utf-8"))
    mapping = {"prompt": req.prompt, "negative_prompt": req.negative_prompt or "", "seed": req.seed, "width": req.width, "height": req.height, "steps": int(config.get("steps") or 20), "guidance": float(config.get("guidance") or 7.5), "checkpoint": config["pipeline"], "lora": config.get("lora") or "", "lora_scale": float(config.get("lora_scale") or 1.0)}
    return _sub(raw, mapping)
