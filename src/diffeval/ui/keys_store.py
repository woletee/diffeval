"""Local BYO API key detection, masking, and optional ~/.diffeval/keys.json storage."""

import json
import os
from pathlib import Path

KEY_VARS = (
    "OPENAI_API_KEY", "GEMINI_API_KEY", "GOOGLE_API_KEY", "BFL_API_KEY",
    "IDEOGRAM_API_KEY", "RECRAFT_API_KEY", "FAL_KEY", "REPLICATE_API_TOKEN",
    "ANTHROPIC_API_KEY", "COMFYUI_URL", "DIFFEVAL_JUDGE_PROVIDER", "DIFFEVAL_JUDGE_MODEL", "DIFFEVAL_JUDGE_BASE_URL",
)
_STORE = Path.home() / ".diffeval" / "keys.json"


def _mask(val: str, name: str) -> str:
    if name in {"COMFYUI_URL", "DIFFEVAL_JUDGE_PROVIDER", "DIFFEVAL_JUDGE_MODEL", "DIFFEVAL_JUDGE_BASE_URL"}:
        return val
    return f"{val[:4]}...{val[-4:]}" if len(val) > 10 else "****"


def load_saved_keys() -> None:
    if _STORE.is_file():
        for k, v in json.loads(_STORE.read_text(encoding="utf-8")).items():
            if k in KEY_VARS and v and not os.environ.get(k):
                os.environ[k] = str(v)


def keys_status() -> dict:
    return {k: {"configured": bool(v := os.environ.get(k, "").strip()), "masked": _mask(v, k) if v else ""} for k in KEY_VARS}
