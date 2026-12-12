"""Resolve BYO API keys from config or environment variables."""

import os


def resolve_key(config: dict, env_names: tuple[str, ...], provider: str, required: bool = True) -> str | None:
    key = config.get("api_key")
    if key:
        return str(key).strip()
    for name in env_names:
        val = os.environ.get(name)
        if val and val.strip():
            return val.strip()
    if required:
        joined = " or ".join(env_names)
        raise RuntimeError(f"{provider} backend requires an API key: set {joined} or pass --api-key.")
    return None
