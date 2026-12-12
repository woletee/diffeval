"""HTTP request handler factory for diffeval ui."""

from http.server import BaseHTTPRequestHandler

from diffeval.ui.routes_get import handle_get
from diffeval.ui.routes_post import handle_post


def make_handler(state):
    class UIHandler(BaseHTTPRequestHandler):
        def do_GET(self):
            handle_get(self, state, self.path)

        def do_POST(self):
            handle_post(self, state, self.path)

        def log_message(self, fmt, *args):
            return

    return UIHandler
