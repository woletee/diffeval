"""Score one seed of samples concurrently with the configured VLM judge."""

from concurrent.futures import ThreadPoolExecutor
import time

from diffeval.metrics.ok import ok
from diffeval.metrics.skipped import skipped
from diffeval.metrics.vlm_judge.config import resolve_judge_config
from diffeval.metrics.vlm_judge.judge_one import judge_one


def score_seed(samples, context, protocol: dict):
    cfg = resolve_judge_config()
    if cfg is None:
        return skipped("vlm_judge", "no VLM judge API key set (set OPENAI_API_KEY, GEMINI_API_KEY, or ANTHROPIC_API_KEY)", True, protocol)
    t0 = time.perf_counter()
    with ThreadPoolExecutor(max_workers=max(1, min(4, len(samples)))) as pool:
        rows = list(pool.map(lambda s: judge_one(s, context, cfg), samples))
    keys = list(dict.fromkeys(k for r in rows for k in r["criteria"]))
    by_crit = {k: round(sum(v) / len(v), 4) if (v := [r["criteria"][k] for r in rows if r["criteria"].get(k) is not None]) else None for k in keys}
    overall = sum(r["overall"] for r in rows) / max(len(rows), 1)
    return ok("vlm_judge", overall, True, protocol, {"judge_provider": cfg["provider"], "judge_model": cfg["model"], "judge_latency_s": round(time.perf_counter() - t0, 4), "by_criterion": by_crit, "per_sample": rows})
