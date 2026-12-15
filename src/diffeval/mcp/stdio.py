"""Stdio JSON-RPC transport loop for diffeval mcp."""

import json
import sys

from diffeval.mcp.rpc import handle_rpc


def serve_stdio(stdin=None, stdout=None) -> int:
    inp, out = stdin or sys.stdin, stdout or sys.stdout
    for raw in inp:
        line = raw.strip()
        if not line:
            continue
        try:
            resp = handle_rpc(json.loads(line))
        except Exception as exc:
            resp = {"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": str(exc)}}
        if resp is not None:
            out.write(json.dumps(resp) + "\n")
            out.flush()
    return 0
