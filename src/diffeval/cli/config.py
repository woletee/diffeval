"""Backend name and config dict from CLI args."""

_KEYS = (
    "pipeline", "dtype", "steps", "guidance", "device", "attention", "variant", "batch_size",
    "api_key", "base_url", "concurrency", "cost_per_image", "workflow", "quality", "aspect_ratio", "style", "timeout",
)


def backend_name(args) -> str:
    if args.backend:
        return args.backend
    if args.pipeline:
        return "diffusers"
    return "dummy"


def backend_config(args) -> dict:
    raw = {key: getattr(args, key, None) for key in _KEYS}
    return {key: value for key, value in raw.items() if value is not None}
