"""imgverify checklist verifier, verify_image MCP tool, and --fail-below CI gate."""

import json
from PIL import Image

from diffeval.cli.main import main
from diffeval.mcp.dispatch import call_tool
from diffeval.registry.tables import VERIFIERS


def test_imgverify_mcp_and_ci_gate(tmp_path, monkeypatch):
    p = tmp_path / "sample.png"
    Image.new("RGB", (16, 16), (90, 120, 150)).save(p)
    cfg = {"provider": "openai", "model": "gpt-4o-mini", "base_url": "http://x", "api_key": "k"}
    reply = json.dumps({"checks": [{"question": "q1", "passed": True, "reason": "ok"}, {"question": "q2", "passed": False, "reason": "blurry"}], "fix_hint": "sharpen text"})
    monkeypatch.setattr("diffeval.verifiers.imgverify.resolve_judge_config", lambda: cfg)
    monkeypatch.setattr("diffeval.verifiers.imgverify.call_vlm", lambda *a: reply)
    r1 = VERIFIERS["imgverify"].verify(p, ["q1", "q2"], threshold=1.0, attempt=1, max_retries=3)
    r2 = VERIFIERS["imgverify"].verify(p, ["q1", "q2"], threshold=1.0, attempt=3, max_retries=3)
    assert r1["action"] == "retry" and r1["pass_rate"] == 0.5 and r2["action"] == "stop"
    mcp_res = json.loads(call_tool("verify_image", {"image_path": str(p), "checklist": ["q1", "q2"], "threshold": 0.5})["content"][0]["text"])
    assert mcp_res["passed"] is True and mcp_res["action"] == "done"
    assert main(["run", "--backend", "dummy", "--suite", "core", "--metrics", "ssim", "--output", str(tmp_path / "r"), "--fail-below", "ssim=1.1"]) == 2
