"""Encode request meta.input_image (file path or data URI) to raw PNG bytes and base64."""

import base64
import io
from pathlib import Path
from PIL import Image


def load_input_b64(req) -> tuple[bytes, str]:
    raw = (req.meta or {}).get("input_image")
    if not raw:
        raise ValueError(f"prompt {req.prompt_id} is missing meta.input_image")
    if isinstance(raw, str) and raw.startswith("data:") and "," in raw:
        b64 = raw.split(",", 1)[1]
        return base64.b64decode(b64), b64
    with Image.open(Path(raw)) as img:
        buf = io.BytesIO()
        img.convert("RGB").save(buf, format="PNG")
        data = buf.getvalue()
    return data, base64.b64encode(data).decode("ascii")
