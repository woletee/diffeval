"""Estimate per-image USD cost with user override support."""

from diffeval.backends.api.pricing_table import BACKEND_DEFAULTS, MODEL_PRICES


def estimate_cost(backend: str, model: str | None, config: dict | None = None) -> float:
    cfg = config or {}
    if cfg.get("cost_per_image") is not None:
        return round(float(cfg["cost_per_image"]), 6)
    low = (model or "").lower()
    for prefix, price in MODEL_PRICES:
        if prefix in low:
            return price
    return BACKEND_DEFAULTS.get(backend, 0.0)
