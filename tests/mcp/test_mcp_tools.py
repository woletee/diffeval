"""MCP generate_and_pick, compare_models, and visual_eval work end-to-end."""

import json
from pathlib import Path
from PIL import Image

from diffeval.mcp.dispatch import call_tool


def test_mcp_generate_compare_and_eval(monkeypatch, tmp_path):
    res = call_tool("generate_and_pick", {"prompt": "red cube", "models": ["dummy:a", "dummy:b"], "width": 64, "height": 64, "output_dir": str(tmp_path / "pick")})
    body = json.loads(res["content"][0]["text"])
    assert not res.get("isError") and body["winner"] and Path(body["winner"]["image_path"]).is_file()
    assert Path(body["card_path"]).is_file()
    cmp_res = call_tool("compare_models", {"suite": "core", "models": ["dummy:a"], "seeds": [0], "width": 64, "height": 64, "output_dir": str(tmp_path / "cmp")})
    assert not cmp_res.get("isError") and len(json.loads(cmp_res["content"][0]["text"])["models"]) == 1
    img = tmp_path / "shot.png"
    Image.new("RGB", (32, 32), (10, 90, 200)).save(img)
    monkeypatch.setenv("OPENAI_API_KEY", "test-key")
    monkeypatch.setattr("diffeval.metrics.vlm_judge.judge_one.call_vlm", lambda *a: '{"scores":{"prompt_adherence":5,"text_rendering":null,"style_brand":5},"rationale":"Crisp."}')
    ev = json.loads(call_tool("visual_eval", {"image_path": str(img), "prompt": "blue square"})["content"][0]["text"])
    assert ev["status"] == "ok" and ev["score"] == 1.0
