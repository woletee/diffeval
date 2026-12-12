"""Tiny PNG fixture helpers for API backend tests."""

import base64
import io
from PIL import Image


def png_bytes(size: int = 8) -> bytes:
    buf = io.BytesIO()
    Image.new("RGB", (size, size), (40, 120, 210)).save(buf, format="PNG")
    return buf.getvalue()


def png_b64(size: int = 16) -> str:
    return base64.b64encode(png_bytes(size)).decode("ascii")
