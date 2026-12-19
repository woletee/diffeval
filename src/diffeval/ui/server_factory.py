"""Create the local ThreadingHTTPServer for diffeval ui."""

from http.server import ThreadingHTTPServer
from pathlib import Path

from diffeval.ui.demo_seed import seed_demo_session
from diffeval.ui.handler import make_handler
from diffeval.ui.keys_store import load_saved_keys
from diffeval.ui.state import UIState


def create_server(host: str = "127.0.0.1", port: int = 7860, outputs_dir: str | Path = "outputs", demo: bool = False) -> ThreadingHTTPServer:
    load_saved_keys()
    root = Path(outputs_dir)
    if demo:
        seed_demo_session(root)
    return ThreadingHTTPServer((host, port), make_handler(UIState(root)))
