"""Save and load multi-model sessions (with fallback wrapper for single runs)."""

import json
from pathlib import Path


def save_session(session_dir: Path, data: dict) -> Path:
    session_dir.mkdir(parents=True, exist_ok=True)
    path = session_dir / "session.json"
    path.write_text(json.dumps(data, indent=2), encoding="utf-8")
    return path


def load_session(session_dir: Path) -> dict | None:
    sfile = session_dir / "session.json"
    if sfile.is_file():
        return json.loads(sfile.read_text(encoding="utf-8"))
    rfile = session_dir / "results.json"
    if not rfile.is_file():
        return None
    body = json.loads(rfile.read_text(encoding="utf-8"))
    bname = (body.get("backend") or {}).get("name") or "model"
    label = (body.get("backend") or {}).get("pipeline") or bname
    model = {"id": bname, "label": label, "backend": bname, "status": "done", "results_path": "results.json", "telemetry": body.get("telemetry", {}), "aggregate": body.get("aggregate", {}), "results": body, "legacy": True}
    return {"id": session_dir.name, "kind": "legacy", "created_at": body.get("created_at", ""), "status": "done", "suite": body.get("suite", {}), "seeds": body.get("seeds", []), "models": [model]}
