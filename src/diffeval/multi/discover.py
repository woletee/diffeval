"""Discover multi-model sessions and legacy runs in an outputs directory."""

from pathlib import Path

from diffeval.multi.session_io import load_session


def discover_sessions(outputs_root: Path) -> list[dict]:
    if not outputs_root.is_dir():
        return []
    found = []
    for child in sorted(outputs_root.iterdir(), key=lambda p: p.stat().st_mtime, reverse=True):
        if not child.is_dir():
            continue
        data = load_session(child)
        if data:
            suite = data.get("suite") or {}
            found.append({"id": data.get("id", child.name), "created_at": data.get("created_at", ""), "status": data.get("status", "done"), "suite_name": suite.get("name", child.name), "num_models": len(data.get("models") or []), "num_prompts": len(suite.get("prompts") or [])})
    return found
