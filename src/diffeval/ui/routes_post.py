"""POST route dispatcher for the diffeval local web control panel."""

from diffeval.ui.http_helpers import read_json, send_json
from diffeval.ui.keys_update import update_keys
from diffeval.ui.session_api import vote_arena


def handle_post(handler, state, path: str) -> None:
    try:
        body = read_json(handler)
        if path == "/api/keys":
            return send_json(handler, {"keys": update_keys(body.get("keys") or {}, bool(body.get("persist")))})
        if path == "/api/runs":
            return send_json(handler, state.launch(body), 202)
        parts = [p for p in path.split("/") if p]
        if len(parts) == 5 and parts[:2] == ["api", "sessions"] and parts[3:] == ["arena", "vote"]:
            res = vote_arena(state.outputs_root, parts[2], body)
            return send_json(handler, res) if res else send_json(handler, {"error": "session not found"}, 404)
        send_json(handler, {"error": "not found"}, 404)
    except Exception as exc:
        send_json(handler, {"error": str(exc)}, 400)
