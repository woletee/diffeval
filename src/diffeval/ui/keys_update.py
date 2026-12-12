"""Update in-process BYO API keys and optionally persist locally."""

import json
import os
from pathlib import Path

from diffeval.ui.keys_store import KEY_VARS, keys_status

_STORE = Path.home() / ".diffeval" / "keys.json"


def update_keys(updates: dict, persist: bool = False) -> dict:
    saved = json.loads(_STORE.read_text(encoding="utf-8")) if persist and _STORE.is_file() else {}
    for k, v in updates.items():
        if k not in KEY_VARS or v is None:
            continue
        text = str(v).strip()
        if text:
            os.environ[k], saved[k] = text, text
        else:
            os.environ.pop(k, None)
            saved.pop(k, None)
    if persist:
        _STORE.parent.mkdir(parents=True, exist_ok=True)
        _STORE.write_text(json.dumps(saved, indent=2), encoding="utf-8")
    return keys_status()
