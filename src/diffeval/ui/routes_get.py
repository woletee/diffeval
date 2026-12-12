"""Top-level GET route dispatcher for the diffeval local web control panel."""

from pathlib import Path
import urllib.parse

from diffeval.multi.discover import discover_sessions
from diffeval.ui.http_helpers import send_json
from diffeval.ui.meta_api import get_meta
from diffeval.ui.routes_session import handle_session_get
from diffeval.ui.serve_file import serve_file

STATIC_DIR = Path(__file__).parent / "static"


def handle_get(handler, state, raw_path: str) -> None:
    parsed = urllib.parse.urlsplit(raw_path)
    path, qs = parsed.path, {k: v[0] for k, v in urllib.parse.parse_qs(parsed.query).items()}
    if path in {"/", "/index.html"} or path.startswith("/static/"):
        return serve_file(handler, STATIC_DIR, "index.html" if path in {"/", "/index.html"} else path[8:])
    if path.startswith("/files/"):
        return serve_file(handler, state.outputs_root, urllib.parse.unquote(path[7:]))
    if path in {"/api/meta", "/api/sessions"}:
        return send_json(handler, get_meta() if path == "/api/meta" else {"sessions": discover_sessions(state.outputs_root)})
    return handle_session_get(handler, state, path, qs)
