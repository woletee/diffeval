"""Launch the local diffeval web control panel."""

from diffeval.ui.server import serve_ui


def command_ui(args, stream=None) -> int:
    return serve_ui(args.host, args.port, args.outputs, open_browser=not args.no_open, stream=stream, demo=args.demo)
