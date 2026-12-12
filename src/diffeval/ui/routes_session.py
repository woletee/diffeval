"""GET handlers for /api/sessions/<id>/* endpoints."""

from diffeval.multi.arena_pair import next_blind_pair
from diffeval.ui.card_api import render_card_bytes
from diffeval.ui.http_helpers import send_bytes, send_json
from diffeval.ui.session_api import get_session_bundle
from diffeval.ui.sse import stream_sse


def handle_session_get(handler, state, path: str, qs: dict) -> None:
    parts = [p for p in path.split("/") if p]
    if len(parts) < 3 or parts[:2] != ["api", "sessions"]:
        return send_json(handler, {"error": "not found"}, 404)
    sid, tail = parts[2], parts[3:]
    if tail == ["events"]:
        return stream_sse(handler, state.hub, sid)
    if tail in (["card.png"], ["card.md"]):
        raw, ctype = render_card_bytes(state.outputs_root, sid, {**qs, "fmt": "md" if tail[0].endswith(".md") else "png"})
        return send_bytes(handler, raw, ctype) if raw is not None else send_json(handler, {"error": "not found"}, 404)
    if not (bundle := get_session_bundle(state.outputs_root, sid)):
        return send_json(handler, {"error": "session not found"}, 404)
    return send_json(handler, {"pair": next_blind_pair(bundle["session"], bundle["arena"]["votes"]), "arena": bundle["arena"]} if tail == ["arena", "next"] else bundle)
