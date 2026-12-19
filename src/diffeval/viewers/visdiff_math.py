"""Compute pixel-aligned MAE, RMSE, PSNR, and changed-pixel percentage."""

import math
import numpy as np
from PIL import Image


def aligned_arrays(a: Image.Image, b: Image.Image) -> tuple[np.ndarray, np.ndarray]:
    ra, rb = a.convert("RGB"), b.convert("RGB")
    if ra.size != rb.size:
        rb = rb.resize(ra.size, Image.Resampling.BILINEAR)
    return np.asarray(ra, dtype=np.float32) / 255.0, np.asarray(rb, dtype=np.float32) / 255.0


def diff_stats(a: Image.Image, b: Image.Image) -> dict:
    xa, xb = aligned_arrays(a, b)
    delta = np.abs(xa - xb)
    mse = float(np.mean(delta * delta))
    psnr = 99.0 if mse < 1e-12 else round(10.0 * math.log10(1.0 / mse), 2)
    changed = float(np.mean(np.max(delta, axis=2) > (5.0 / 255.0)) * 100.0)
    return {"mae": round(float(np.mean(delta)), 5), "rmse": round(math.sqrt(mse), 5), "psnr_db": psnr, "changed_pct": round(changed, 2), "max_diff": round(float(np.max(delta)), 4)}
