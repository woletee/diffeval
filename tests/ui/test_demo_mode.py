"""diffeval ui --demo seeds a zero-key 3x3 showcase session with images, VLM scores, and Arena Elo."""

import json
import threading

from diffeval.ui.server_factory import create_server
from tests.ui.helpers import ui_req


def test_ui_demo_mode(tmp_path):
    srv = create_server("127.0.0.1", 0, tmp_path, demo=True)
    base = f"http://127.0.0.1:{srv.server_port}"
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    try:
        code, raw = ui_req(base, "/api/sessions/demo-showcase")
        bundle = json.loads(raw)
        assert code == 200 and bundle["session"]["status"] == "done" and len(bundle["session"]["models"]) == 3
        assert len(bundle["session"]["suite"]["prompts"]) == 3 and len(bundle["arena"]["votes"]) == 4
        img_code, img_bytes = ui_req(base, "/files/demo-showcase/models/gpt-image-2-6-flare/images/seed_0/swiss_poster.png")
        assert img_code == 200 and len(img_bytes) > 500
    finally:
        srv.shutdown(), srv.server_close()
