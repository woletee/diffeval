"""Execute backend image generation requests concurrently with timing and cost."""

from concurrent.futures import ThreadPoolExecutor
import time

from diffeval.types.sample import Sample


def _run_one(req, worker_fn, unit_cost: float) -> Sample:
    t0 = time.perf_counter()
    image = worker_fn(req)
    elapsed = round(time.perf_counter() - t0, 4)
    w, h = getattr(image, "size", (req.width, req.height))
    return Sample(req.prompt_id, req.prompt, req.seed, w, h, image, None, req.negative_prompt, req.meta, elapsed, unit_cost)


def run_parallel(requests, worker_fn, unit_cost: float, concurrency: int = 4) -> list[Sample]:
    workers = max(1, min(int(concurrency), max(len(requests), 1)))
    if workers == 1 or len(requests) <= 1:
        return [_run_one(req, worker_fn, unit_cost) for req in requests]
    with ThreadPoolExecutor(max_workers=workers) as pool:
        return list(pool.map(lambda r: _run_one(r, worker_fn, unit_cost), requests))
