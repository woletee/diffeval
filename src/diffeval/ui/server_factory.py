"""Create the local ThreadingHTTPServer for diffeval ui."""

from http.server import ThreadingHTTPServer
from pathlib import Path

from diffeval.ui.handler import make_handler
from diffeval.ui.keys_store import load_saved_keys
from diffeval.ui.state import UIState


def create_server(host: str = "127.0.0.1", port: int = 7860, outputs_dir: str | Path = "outputs") -> ThreadingHTTPServer:
    load_saved_keys()
    return ThreadingHTTPServer((host, port), make_handler(UIState(Path(outputs_dir))))
