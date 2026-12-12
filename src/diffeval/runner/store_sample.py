"""Save one generated sample to PNG, stamp latency, and emit event."""

from pathlib import Path

from diffeval.runner.relpath import relpath
from diffeval.runner.save_png import save_png


def store_sample(sample, folder: Path, out_root: Path, per_item: float, on_event=None):
    path = folder / f"{sample.prompt_id}.png"
    save_png(sample.image, path)
    sample.path, sample.image = relpath(path, out_root), None
    sample.latency_s = per_item if sample.latency_s is None else round(float(sample.latency_s), 4)
    if on_event:
        on_event({"type": "sample", "sample": sample})
    return sample
