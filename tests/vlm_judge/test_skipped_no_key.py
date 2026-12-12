"""vlm_judge honestly returns skipped when no VLM API key is configured."""

from pathlib import Path
from PIL import Image

from diffeval.metrics.vlm_judge.metric import VLMJudge
from diffeval.types.context import EvalContext
from diffeval.types.sample import Sample


def test_vlm_judge_skips_without_key(monkeypatch, tmp_path):
    for var in ("DIFFEVAL_JUDGE_PROVIDER", "DIFFEVAL_JUDGE_API_KEY", "DIFFEVAL_JUDGE_BASE_URL", "OPENAI_API_KEY", "GEMINI_API_KEY", "GOOGLE_API_KEY", "ANTHROPIC_API_KEY"):
        monkeypatch.delenv(var, raising=False)
    s = Sample("p1", "red cube", 0, 16, 16, Image.new("RGB", (16, 16)), None)
    res = VLMJudge().compute([s], EvalContext(Path(tmp_path), None, "cpu", 0, None, None, 1))
    assert res.status == "skipped" and res.value is None and "API key" in (res.error or "")
