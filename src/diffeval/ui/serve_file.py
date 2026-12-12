"""Serve a static asset or safe output file with 404 fallback."""

from pathlib import Path

from diffeval.ui.http_helpers import send_bytes, send_json
from diffeval.ui.safe_file import safe_file


def serve_file(handler, root: Path, rel: str) -> None:
    path, ctype = safe_file(root, rel)
    send_bytes(handler, path.read_bytes(), ctype) if path else send_json(handler, {"error": "not found"}, 404)
