"""MCP list_models tool implementation."""

from diffeval.ui.keys_store import load_saved_keys
from diffeval.ui.meta_api import get_meta


def tool_list_models(_args: dict) -> dict:
    load_saved_keys()
    meta = get_meta()
    suites = [{"name": s["name"], "description": s["description"], "num_prompts": len(s["prompts"])} for s in meta["suites"]]
    return {"version": meta["version"], "backends": meta["backends"], "presets": meta["presets"], "metrics": meta["metrics"], "suites": suites, "keys": meta["keys"]}
