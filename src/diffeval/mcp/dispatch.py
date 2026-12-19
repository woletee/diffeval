"""Dispatch MCP tools/call requests to concrete diffeval tool handlers."""

import json

from diffeval.mcp.tool_compare import tool_compare_models
from diffeval.mcp.tool_eval import tool_visual_eval
from diffeval.mcp.tool_generate import tool_generate_and_pick
from diffeval.mcp.tool_list import tool_list_models
from diffeval.mcp.tool_verify import tool_verify_image

_HANDLERS = {"list_models": tool_list_models, "generate_and_pick": tool_generate_and_pick, "compare_models": tool_compare_models, "visual_eval": tool_visual_eval, "verify_image": tool_verify_image}


def call_tool(name: str, arguments: dict | None) -> dict:
    if name not in _HANDLERS:
        return {"isError": True, "content": [{"type": "text", "text": f"Unknown tool: {name}"}]}
    try:
        return {"content": [{"type": "text", "text": json.dumps(_HANDLERS[name](arguments or {}), indent=2)}]}
    except Exception as exc:
        return {"isError": True, "content": [{"type": "text", "text": str(exc)}]}
