"""Locate a generated sample PNG path inside a session directory."""

from pathlib import Path


def sample_image_path(session_dir: Path, model: dict, prompt_id: str, seed: int) -> Path | None:
    prefix = session_dir if model.get("legacy") else session_dir / "models" / model["id"]
    for srow in (model.get("results") or {}).get("per_seed", []):
        if int(srow.get("seed", -1)) == int(seed):
            for samp in srow.get("samples", []):
                if samp.get("prompt_id") == prompt_id and samp.get("path"):
                    cand = prefix / samp["path"]
                    return cand if cand.is_file() else None
    fallback = prefix / "images" / f"seed_{seed}" / f"{prompt_id}.png"
    return fallback if fallback.is_file() else None
