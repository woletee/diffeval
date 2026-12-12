"""OpenAI and Google (Imagen + Gemini) backends decode images and stamp telemetry."""

from diffeval.backends.google.backend import GoogleBackend
from diffeval.backends.openai.backend import OpenAIBackend
from diffeval.types.request import GenerationRequest
from tests.api.helpers import png_b64


def test_openai_and_google(monkeypatch):
    b64 = png_b64(16)
    monkeypatch.setattr("diffeval.backends.openai.call.request_json", lambda u, m, h, b, timeout=120: {"data": [{"b64_json": b64}]})
    monkeypatch.setattr("diffeval.backends.google.call.request_json", lambda u, m, h, b, timeout=120: {"predictions": [{"bytesBase64Encoded": b64}]} if ":predict" in u else {"candidates": [{"content": {"parts": [{"inlineData": {"data": b64}}]}}]})
    req = GenerationRequest("p1", "a red cube", 0, 512, 512)
    outs = []
    for cls, model in ((OpenAIBackend, "gpt-image-1"), (GoogleBackend, "imagen-4.0-generate-001"), (GoogleBackend, "gemini-2.5-flash-image-preview")):
        be = cls.from_config({"api_key": "k", "pipeline": model})
        be.prepare()
        outs.append(be.generate([req])[0])
    assert all(s.image.size == (16, 16) and s.latency_s >= 0 for s in outs)
    assert [s.cost_usd for s in outs] == [0.04, 0.04, 0.039]
