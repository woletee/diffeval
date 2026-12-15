"""api_edit backend routes BFL Kontext, Gemini Edit, fal.ai, and Replicate edits."""

from PIL import Image

from diffeval.backends.api_edit.backend import ApiEditBackend
from diffeval.types.request import GenerationRequest
from tests.api.helpers import png_b64, png_bytes


def test_api_edit_providers(monkeypatch, tmp_path):
    src = tmp_path / "src.png"
    Image.new("RGB", (16, 16), (120, 40, 200)).save(src)
    b64, raw = png_b64(16), png_bytes(16)
    monkeypatch.setattr("diffeval.backends.api.decode.fetch_bytes", lambda u, headers=None, timeout=120: raw)
    monkeypatch.setattr("diffeval.backends.api_edit.providers_edit.request_json", lambda u, m, h, b=None, timeout=120: {"id": "1", "polling_url": "https://p"} if m == "POST" and "bfl.ai" in u else ({"status": "Ready", "result": {"sample": "https://img"}} if "https://p" in u else {"candidates": [{"content": {"parts": [{"inlineData": {"data": b64}}]}}]}))
    monkeypatch.setattr("diffeval.backends.api_edit.providers_hosted.request_json", lambda u, m, h, b=None, timeout=120: {"images": [{"url": "https://img"}]} if "fal.run" in u else {"output": ["https://img"]})
    req = GenerationRequest("e1", "make golden hour", 0, 512, 512, meta={"input_image": str(src)})
    for spec in ("bfl:flux-kontext-pro", "google:gemini-2.5-flash-image-preview", "fal:fal-ai/flux-pro/kontext", "replicate:black-forest-labs/flux-kontext-pro"):
        be = ApiEditBackend.from_config({"pipeline": spec, "api_key": "k"})
        be.prepare()
        assert be.generate([req])[0].image.size == (16, 16)
