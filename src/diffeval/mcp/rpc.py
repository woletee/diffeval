"""Handle one JSON-RPC 2.0 MCP message and return a response dict or None."""

import diffeval
from diffeval.mcp.dispatch import call_tool
from diffeval.mcp.schemas import TOOLS

PROTOCOL_VERSION = "2024-11-05"


def handle_rpc(msg: dict) -> dict | None:
    method, req_id = msg.get("method", ""), msg.get("id")
    if method == "initialize":
        result = {"protocolVersion": PROTOCOL_VERSION, "capabilities": {"tools": {}}, "serverInfo": {"name": "diffeval", "version": diffeval.__version__}}
        return {"jsonrpc": "2.0", "id": req_id, "result": result}
    if method.startswith("notifications/"):
        return None
    if method == "ping":
        return {"jsonrpc": "2.0", "id": req_id, "result": {}}
    if method == "tools/list":
        return {"jsonrpc": "2.0", "id": req_id, "result": {"tools": TOOLS}}
    if method == "tools/call":
        p = msg.get("params") or {}
        return {"jsonrpc": "2.0", "id": req_id, "result": call_tool(p.get("name", ""), p.get("arguments"))}
    return None if req_id is None else {"jsonrpc": "2.0", "id": req_id, "error": {"code": -32601, "message": f"Method not found: {method}"}}
