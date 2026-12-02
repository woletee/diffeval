"""Locate a pre-generated image for one prompt and seed."""

from pathlib import Path

EXTS = (".png", ".jpg", ".jpeg", ".webp")


def find_image(root: Path, prompt_id: str, seed: int) -> Path:
    bases = [root / f"seed_{seed}" / prompt_id, root / prompt_id]
    for base in bases:
        for ext in EXTS:
            cand = base.with_suffix(ext)
            if cand.is_file():
                return cand
    raise FileNotFoundError(f"missing image for {prompt_id} (seed {seed}) in {root}")
