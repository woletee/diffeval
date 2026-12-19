"""Run the local web control panel server until interrupted."""

from pathlib import Path
import sys
import webbrowser

from diffeval.ui.server_factory import create_server


def serve_ui(host: str = "127.0.0.1", port: int = 7860, outputs_dir: str | Path = "outputs", open_browser: bool = True, stream=None, demo: bool = False) -> int:
    server = create_server(host, port, outputs_dir, demo=demo)
    url = f"http://{host}:{server.server_port}" + ("/?session=demo-showcase" if demo else "")
    print(f"diffeval studio running at {url}  (outputs: {Path(outputs_dir).resolve()})", file=stream or sys.stdout)
    if open_browser:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
    return 0
