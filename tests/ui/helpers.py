"""HTTP test client helper for diffeval ui tests (bypasses system proxies for localhost)."""

import json
import time
import urllib.request

_OPENER = urllib.request.build_opener(urllib.request.ProxyHandler({}))


def ui_req(base: str, path: str, body: dict | None = None):
    data = None if body is None else json.dumps(body).encode("utf-8")
    hdrs = {"Content-Type": "application/json"} if data else {}
    with _OPENER.open(urllib.request.Request(f"{base}{path}", data=data, headers=hdrs), timeout=10) as r:
        return r.status, r.read()


def wait_session_done(base: str, sid: str) -> dict:
    for _ in range(50):
        data = json.loads(ui_req(base, f"/api/sessions/{sid}")[1])
        if data["session"]["status"] == "done":
            return data
        time.sleep(0.1)
    raise TimeoutError(f"session {sid} did not finish")
