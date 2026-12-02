"""Peak Signal-to-Noise Ratio (dB) between two RGB images."""

import math

import numpy as np


def psnr_pair(gen, ref) -> float:
    a = np.asarray(gen, dtype=np.float64)
    b = np.asarray(ref, dtype=np.float64)
    mse = float(np.mean((a - b) ** 2))
    if mse <= 0.0:
        return 100.0
    return 10.0 * math.log10((255.0 ** 2) / mse)
