"""Seed a zero-API-key demo session (3 prompts x 3 models + Elo votes) for diffeval ui --demo."""

from datetime import datetime, timezone
from pathlib import Path

from diffeval.multi.arena import record_vote
from diffeval.multi.session_io import save_session
from diffeval.ui.demo_data import DEMO_MODELS, DEMO_PROMPTS, DEMO_VOTES
from diffeval.ui.demo_model import build_demo_model


def seed_demo_session(outputs_root: Path, session_id: str = "demo-showcase") -> Path:
    sdir = Path(outputs_root) / session_id
    if (sdir / "session.json").is_file():
        return sdir
    models = [build_demo_model(sdir, i, spec) for i, spec in enumerate(DEMO_MODELS)]
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    save_session(sdir, {"id": session_id, "kind": "multi", "created_at": stamp, "status": "done", "suite": {"name": "demo-showcase", "description": "Zero-key bundled showcase", "width": 384, "height": 384, "prompts": list(DEMO_PROMPTS)}, "seeds": [0], "metrics": ["vlm_judge"], "models": models})
    for left, right, pid, choice in DEMO_VOTES:
        record_vote(sdir, [m[0] for m in DEMO_MODELS], {"left_model": left, "right_model": right, "prompt_id": pid, "seed": 0, "choice": choice})
    return sdir
