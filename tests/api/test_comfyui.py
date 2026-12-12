"""ComfyUI builds LoRA graphs, renders workflow templates, and costs $0."""

import json

from diffeval.backends.comfyui.backend import ComfyUIBackend
from diffeval.backends.comfyui.workflow import build_workflow
from diffeval.types.request import GenerationRequest
from tests.api.helpers import png_bytes


def test_comfyui_workflow_and_generate(monkeypatch, tmp_path):
    req = GenerationRequest("p1", "cyberpunk owl", 7, 512, 512, "blurry")
    graph = build_workflow(req, {"pipeline": "sdxl.safetensors", "lora": "style.safetensors", "lora_scale": 0.8})
    assert "10" in graph and graph["10"]["inputs"]["lora_name"] == "style.safetensors"
    tpl = tmp_path / "flow.json"
    tpl.write_text(json.dumps({"1": {"inputs": {"text": "{{prompt}}", "seed": "{{seed}}"}}}), encoding="utf-8")
    assert build_workflow(req, {"pipeline": "x", "workflow": str(tpl)})["1"]["inputs"] == {"text": "cyberpunk owl", "seed": 7}
    monkeypatch.setattr("diffeval.backends.api.decode.fetch_bytes", lambda u, headers=None, timeout=120: png_bytes(12))
    monkeypatch.setattr("diffeval.backends.comfyui.call.request_json", lambda u, m, body=None, timeout=120: {"prompt_id": "abc"} if m == "POST" else {"abc": {"outputs": {"9": {"images": [{"filename": "x.png"}]}}}})
    be = ComfyUIBackend.from_config({"base_url": "http://127.0.0.1:8188"})
    be.prepare()
    s = be.generate([req])[0]
    assert s.image.size == (12, 12) and s.cost_usd == 0.0
