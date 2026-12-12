"""BFL, Replicate, fal.ai, Ideogram, and Recraft backends return RGB samples."""

from diffeval.registry.tables import BACKENDS
from diffeval.types.request import GenerationRequest
from tests.api.helpers import png_bytes


def test_cloud_backends_mocked(monkeypatch):
    raw = png_bytes(8)
    monkeypatch.setattr("diffeval.backends.api.decode.fetch_bytes", lambda u, headers=None, timeout=120: raw)
    monkeypatch.setattr("diffeval.backends.bfl.call.request_json", lambda u, m, h, b=None, timeout=120: {"id": "1", "polling_url": "https://p"} if m == "POST" else {"status": "Ready", "result": {"sample": "https://img"}})
    monkeypatch.setattr("diffeval.backends.replicate.call.request_json", lambda u, m, h, b=None, timeout=120: {"status": "succeeded", "output": ["https://img"]})
    monkeypatch.setattr("diffeval.backends.fal.call.request_json", lambda u, m, h, b=None, timeout=120: {"images": [{"url": "https://img"}]})
    monkeypatch.setattr("diffeval.backends.ideogram.call.request_json", lambda u, m, h, b=None, timeout=120: {"data": [{"url": "https://img"}]})
    monkeypatch.setattr("diffeval.backends.recraft.call.request_json", lambda u, m, h, b=None, timeout=120: {"data": [{"url": "https://img"}]})
    reqs = [GenerationRequest("a", "cat", 0, 512, 512), GenerationRequest("b", "dog", 1, 512, 512)]
    for name in ("bfl", "replicate", "fal", "ideogram", "recraft"):
        be = BACKENDS[name].from_config({"api_key": "k", "concurrency": 2})
        be.prepare()
        out = be.generate(reqs)
        assert [s.prompt_id for s in out] == ["a", "b"] and out[0].image.size == (8, 8) and out[0].cost_usd > 0
