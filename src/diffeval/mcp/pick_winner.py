"""Select the highest-scoring model & image path from a parallel run."""

from pathlib import Path

from diffeval.multi.sample_path import sample_image_path


def _score_of(model: dict) -> float:
    row = (model.get("aggregate") or {}).get("vlm_judge") or {}
    return float(row["mean"]) if row.get("status") == "ok" and row.get("mean") is not None else -1.0


def _rationale_of(model: dict, prompt_id: str) -> str:
    metrics = [m for sr in (model.get("results") or {}).get("per_seed") or [] for m in sr.get("metrics") or [] if m.get("name") == "vlm_judge" and m.get("status") == "ok"]
    items = [item for m in metrics for item in (m.get("details") or {}).get("per_sample") or [] if item.get("prompt_id") == prompt_id]
    return str(items[0].get("rationale") or "") if items else ""


def pick_winner(session: dict, session_dir: Path, prompt_id: str, seed: int) -> dict | None:
    done = [m for m in session.get("models") or [] if m.get("status") == "done"]
    if not done:
        return None
    best = max(done, key=lambda m: (_score_of(m), -(m.get("telemetry", {}).get("mean_latency_s") or 999.0)))
    img, score = sample_image_path(session_dir, best, prompt_id, seed), _score_of(best)
    return {"model_id": best["id"], "label": best["label"], "backend": best["backend"], "image_path": str(img) if img else None, "vlm_judge": None if score < 0 else score, "rationale": _rationale_of(best, prompt_id), "telemetry": best.get("telemetry", {})}
