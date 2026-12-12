"""vlm_judge scores rubric criteria, ignores N/A null criteria, and stores rationales."""

import json
from pathlib import Path
from PIL import Image

from diffeval.metrics.vlm_judge.metric import VLMJudge
from diffeval.types.context import EvalContext
from diffeval.types.sample import Sample


def test_vlm_judge_rubric_scoring(monkeypatch, tmp_path):
    monkeypatch.setenv("OPENAI_API_KEY", "test-key")
    monkeypatch.delenv("DIFFEVAL_JUDGE_PROVIDER", raising=False)
    reply = json.dumps({"scores": {"prompt_adherence": 5, "text_rendering": None, "style_brand": 3}, "rationale": "Exact match."})
    monkeypatch.setattr("diffeval.metrics.vlm_judge.judge_one.call_vlm", lambda cfg, text, mime, b64: reply)
    s = Sample("p1", "red cube", 0, 16, 16, Image.new("RGB", (16, 16)), None, meta={"brand_brief": "minimal"})
    res = VLMJudge().compute([s], EvalContext(Path(tmp_path), None, "cpu", 0, None, None, 1))
    assert res.status == "ok" and res.value == 0.75
    assert res.details["by_criterion"] == {"prompt_adherence": 1.0, "text_rendering": None, "style_brand": 0.5}
    assert res.details["per_sample"][0]["rationale"] == "Exact match."
