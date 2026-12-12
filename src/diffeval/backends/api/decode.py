"""Decode base64, data URI, URL, or raw bytes into an RGB PIL Image."""

import base64
import io
from PIL import Image

from diffeval.backends.api.http_bytes import fetch_bytes


def decode_image(b64: str | None = None, url: str | None = None, raw: bytes | None = None, headers: dict | None = None, timeout: float = 120.0) -> Image.Image:
    if b64 is not None:
        payload = b64.split(",", 1)[1] if b64.startswith("data:") and "," in b64 else b64
        raw = base64.b64decode(payload)
    elif url is not None:
        raw = base64.b64decode(url.split(",", 1)[1]) if url.startswith("data:") else fetch_bytes(url, headers=headers, timeout=timeout)
    if raw is None:
        raise RuntimeError("API response did not contain image data or URL.")
    with Image.open(io.BytesIO(raw)) as img:
        return img.convert("RGB")
