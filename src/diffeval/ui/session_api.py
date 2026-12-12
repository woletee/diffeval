"""Session detail and Blind Arena vote API helpers."""

from pathlib import Path

from diffeval.multi.arena import load_arena, record_vote
from diffeval.multi.arena_pair import next_blind_pair
from diffeval.multi.session_io import load_session


def get_session_bundle(outputs_root: Path, sid: str) -> dict | None:
    sdir = outputs_root / sid
    data = load_session(sdir)
    if not data:
        return None
    mids = [m["id"] for m in data.get("models") or []]
    return {"session": data, "arena": load_arena(sdir, mids)}


def vote_arena(outputs_root: Path, sid: str, body: dict) -> dict | None:
    bundle = get_session_bundle(outputs_root, sid)
    if not bundle:
        return None
    mids = [m["id"] for m in bundle["session"].get("models") or []]
    arena = record_vote(outputs_root / sid, mids, body)
    return {"arena": arena, "next_pair": next_blind_pair(bundle["session"], arena["votes"])}
