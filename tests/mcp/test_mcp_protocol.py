"""MCP JSON-RPC stdio server handles initialize, tools/list, and list_models."""

import io
import json

from diffeval.mcp.stdio import serve_stdio


def test_mcp_stdio_handshake_and_list():
    msgs = [
        {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {}},
        {"jsonrpc": "2.0", "method": "notifications/initialized"},
        {"jsonrpc": "2.0", "id": 2, "method": "tools/list"},
        {"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "list_models", "arguments": {}}},
    ]
    out = io.StringIO()
    assert serve_stdio(io.StringIO("\n".join(json.dumps(m) for m in msgs) + "\n"), out) == 0
    replies = [json.loads(line) for line in out.getvalue().splitlines() if line.strip()]
    assert [r["id"] for r in replies] == [1, 2, 3]
    names = {t["name"] for t in replies[1]["result"]["tools"]}
    assert {"list_models", "generate_and_pick", "compare_models", "visual_eval"} <= names
    payload = json.loads(replies[2]["result"]["content"][0]["text"])
    assert any(s["name"] == "typography" for s in payload["suites"])
