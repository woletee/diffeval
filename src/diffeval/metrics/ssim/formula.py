"""Wang et al. (2004) SSIM over non-overlapping 8x8 RGB blocks."""

import numpy as np

C1 = (0.01 * 255.0) ** 2
C2 = (0.03 * 255.0) ** 2


def ssim_pair(gen, ref) -> float:
    a = np.asarray(gen, dtype=np.float64)
    b = np.asarray(ref, dtype=np.float64)
    h, w, c = a.shape
    bh, bw = h // 8, w // 8
    if bh == 0 or bw == 0:
        return 0.0
    pa = a[: bh * 8, : bw * 8].reshape(bh, 8, bw, 8, c)
    pb = b[: bh * 8, : bw * 8].reshape(bh, 8, bw, 8, c)
    ma, mb = pa.mean(axis=(1, 3)), pb.mean(axis=(1, 3))
    va, vb = ((pa - ma[:, None, :, None, :]) ** 2).mean(axis=(1, 3)), ((pb - mb[:, None, :, None, :]) ** 2).mean(axis=(1, 3))
    cov = ((pa - ma[:, None, :, None, :]) * (pb - mb[:, None, :, None, :])).mean(axis=(1, 3))
    num = (2.0 * ma * mb + C1) * (2.0 * cov + C2)
    den = (ma * ma + mb * mb + C1) * (va + vb + C2)
    return float(np.mean(num / den))
