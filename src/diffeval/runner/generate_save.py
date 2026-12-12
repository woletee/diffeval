"""Generate in chunks, save each PNG, track timing, and drop pixels from memory."""

from pathlib import Path
import time

from diffeval.runner.store_sample import store_sample

CHUNK = 64


def generate_save(backend, requests, folder: Path, output_dir, on_event=None) -> list:
    out_root, samples = Path(output_dir), []
    for start in range(0, len(requests), CHUNK):
        t0 = time.perf_counter()
        batch = backend.generate(requests[start:start + CHUNK])
        per_item = round((time.perf_counter() - t0) / max(len(batch), 1), 4)
        for sample in batch:
            samples.append(store_sample(sample, folder, out_root, per_item, on_event))
    return samples
