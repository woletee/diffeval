"""Normalize configuration for cloud API and HTTP backends."""

import os


def read_api_config(config: dict, default_model: str, default_url: str, url_env: str | None = None, default_concurrency: int = 4) -> dict:
    base = config.get("base_url") or (os.environ.get(url_env) if url_env else None) or default_url
    concurrency = int(config.get("concurrency") or config.get("batch_size") or default_concurrency)
    if concurrency < 1:
        raise ValueError("concurrency must be >= 1")
    out = dict(config)
    out["pipeline"] = config.get("pipeline") or default_model
    out["base_url"] = str(base).rstrip("/")
    out["concurrency"] = concurrency
    out["batch_size"] = concurrency
    out["timeout"] = float(config.get("timeout") or 180.0)
    return out
