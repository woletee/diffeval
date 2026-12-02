"""Tests for paired PSNR and SSIM metrics."""

from PIL import Image

from diffeval.metrics.psnr.formula import psnr_pair
from diffeval.metrics.ssim.formula import ssim_pair
from diffeval.registry.lookup import get
from diffeval.registry.tables import METRICS
from diffeval.types.context import EvalContext
from diffeval.types.sample import Sample


def test_psnr_and_ssim_identical_and_different(tmp_path):
    a = Image.new("RGB", (32, 32), (120, 130, 140))
    b = Image.new("RGB", (32, 32), (10, 20, 30))
    assert psnr_pair(a, a) == 100.0
    assert abs(ssim_pair(a, a) - 1.0) < 1e-6
    assert psnr_pair(a, b) < 20.0
    assert ssim_pair(a, b) < 0.5
    ref = tmp_path / "ref.png"
    a.save(ref)
    ctx = EvalContext(tmp_path, None, "cpu", 0, None, None, 1)
    res = get(METRICS, "ssim", "metric")().compute([Sample("p1", "x", 0, 32, 32, a, None, meta={"input_image": str(ref)})], ctx)
    assert res.status == "ok" and abs(res.value - 1.0) < 1e-6
