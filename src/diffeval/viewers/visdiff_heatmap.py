"""Render 1x-20x perceptual RGB difference heatmaps."""

import numpy as np
from PIL import Image

from diffeval.viewers.visdiff_math import aligned_arrays


def diff_heatmap(a: Image.Image, b: Image.Image, gain: float = 4.0) -> Image.Image:
    xa, xb = aligned_arrays(a, b)
    mag = np.clip(np.mean(np.abs(xa - xb), axis=2) * max(1.0, min(20.0, float(gain))), 0.0, 1.0)
    r = np.clip(mag * 2.4, 0.0, 1.0)
    g = np.clip((mag - 0.35) * 2.2, 0.0, 1.0)
    bl = np.clip((mag - 0.72) * 3.5, 0.0, 1.0)
    rgb = np.stack((r, g, bl), axis=2) * 255.0
    return Image.fromarray(rgb.astype(np.uint8), mode="RGB")
