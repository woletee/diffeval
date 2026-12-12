"""diffeval ui serves HTML, launches parallel runs, votes in Arena, and renders cards."""

import json
import threading

from diffeval.ui.server_factory import create_server
from tests.ui.helpers import ui_req, wait_session_done


def test_ui_end_to_end(tmp_path):
    srv = create_server("127.0.0.1", 0, tmp_path)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_port}"
    try:
        assert ui_req(base, "/")[0] == 200 and b"openai" in ui_req(base, "/api/meta")[1]
        run_body = {"name": "ui-smoke", "prompts": ["red cube"], "seeds": [0], "width": 64, "height": 64, "metrics": ["vlm_judge"], "targets": [{"id": "m1", "label": "M1", "backend": "dummy"}, {"id": "m2", "label": "M2", "backend": "dummy"}]}
        sid = json.loads(ui_req(base, "/api/runs", run_body)[1])["session_id"]
        wait_session_done(base, sid)
        voted = json.loads(ui_req(base, f"/api/sessions/{sid}/arena/vote", {"prompt_id": "p1", "seed": 0, "left_model": "m1", "right_model": "m2", "choice": "left"})[1])
        assert voted["arena"]["leaderboard"][0]["model_id"] == "m1"
        assert ui_req(base, f"/api/sessions/{sid}/card.png")[1][:4] == b"\x89PNG"
        assert b"# diffeval Comparison" in ui_req(base, f"/api/sessions/{sid}/card.md")[1]
    finally:
        srv.shutdown()
        srv.server_close()
