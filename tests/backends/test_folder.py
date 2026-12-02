"""Tests for the universal folder backend."""

from PIL import Image

from diffeval.registry.lookup import get
from diffeval.registry.tables import BACKENDS
from diffeval.types.request import GenerationRequest


def test_folder_backend_loads_png(tmp_path):
    Image.new("RGB", (32, 32), (10, 20, 30)).save(tmp_path / "p1.png")
    backend = get(BACKENDS, "folder", "backend").from_config({"pipeline": str(tmp_path)})
    backend.prepare()
    samples = backend.generate([GenerationRequest("p1", "a test", 0, 16, 16)])
    assert len(samples) == 1 and samples[0].prompt_id == "p1"
    assert samples[0].image.size == (16, 16)
    assert samples[0].image.getpixel((0, 0)) == (10, 20, 30)
