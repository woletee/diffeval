"""Aggregate per-sample latency and cost telemetry for a run."""

import math


def _pct(values: list[float], ratio: float) -> float:
    ordered = sorted(values)
    idx = min(len(ordered) - 1, max(0, math.ceil(ratio * len(ordered)) - 1))
    return round(ordered[idx], 4)


def summarize_telemetry(per_seed: list[dict]) -> dict:
    samples = [item for seed in per_seed for item in seed.get("samples", [])]
    lat = [float(s["latency_s"]) for s in samples if s.get("latency_s") is not None]
    costs = [float(s["cost_usd"]) for s in samples if s.get("cost_usd") is not None]
    return {
        "num_images": len(samples),
        "mean_latency_s": round(sum(lat) / len(lat), 4) if lat else None,
        "p50_latency_s": _pct(lat, 0.5) if lat else None,
        "p95_latency_s": _pct(lat, 0.95) if lat else None,
        "total_cost_usd": round(sum(costs), 6) if costs else None,
        "cost_per_image_usd": round(sum(costs) / len(costs), 6) if costs else None,
    }
