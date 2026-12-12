"""Standard describe() payload for HTTP/API backends (never leaks secrets)."""

from diffeval.backends.api.pricing import estimate_cost


def describe_api(name: str, config: dict, device: str = "api") -> dict:
    model = config.get("pipeline")
    return {
        "name": name,
        "pipeline": model,
        "base_url": config.get("base_url"),
        "dtype": None,
        "requested_dtype": None,
        "steps": config.get("steps"),
        "guidance": config.get("guidance"),
        "steps_source": "cli" if config.get("steps") is not None else "provider-default",
        "guidance_source": "cli" if config.get("guidance") is not None else "provider-default",
        "batch_size": config.get("batch_size", config.get("concurrency", 4)),
        "concurrency": config.get("concurrency", 4),
        "cost_per_image_usd": estimate_cost(name, model, config),
        "device": device,
        "attention_backend": "none",
        "variant": config.get("quality") or config.get("style"),
    }
