"""Flags for diffeval ui."""


def add_ui_flags(parser) -> None:
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=7860)
    parser.add_argument("--outputs", default="outputs")
    parser.add_argument("--demo", action="store_true")
    parser.add_argument("--no-open", dest="no_open", action="store_true")
