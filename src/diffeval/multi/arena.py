"""Persist Blind A/B Arena votes and compute live leaderboard."""

from datetime import datetime, timezone
import json
from pathlib import Path

from diffeval.multi.arena_elo import compute_elo


def load_arena(session_dir: Path, model_ids: list[str]) -> dict:
    path = session_dir / "arena.json"
    votes = json.loads(path.read_text(encoding="utf-8")).get("votes", []) if path.is_file() else []
    return {"votes": votes, "leaderboard": compute_elo(model_ids, votes)}


def record_vote(session_dir: Path, model_ids: list[str], vote: dict) -> dict:
    path = session_dir / "arena.json"
    votes = json.loads(path.read_text(encoding="utf-8")).get("votes", []) if path.is_file() else []
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    votes.append({"prompt_id": vote["prompt_id"], "seed": int(vote.get("seed", 0)), "left_model": vote["left_model"], "right_model": vote["right_model"], "choice": vote["choice"], "ts": stamp})
    data = {"votes": votes, "leaderboard": compute_elo(model_ids, votes)}
    path.write_text(json.dumps(data, indent=2), encoding="utf-8")
    return data
