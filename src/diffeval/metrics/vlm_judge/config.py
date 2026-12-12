"""Resolve VLM judge provider, model, base URL, and BYO API key from env."""

import os

_DEFAULTS = {
    "openai": ("gpt-4o-mini", "https://api.openai.com/v1", ("DIFFEVAL_JUDGE_API_KEY", "OPENAI_API_KEY")),
    "google": ("gemini-2.5-flash", "https://generativelanguage.googleapis.com/v1beta", ("DIFFEVAL_JUDGE_API_KEY", "GEMINI_API_KEY", "GOOGLE_API_KEY")),
    "anthropic": ("claude-sonnet-4-20250514", "https://api.anthropic.com/v1", ("DIFFEVAL_JUDGE_API_KEY", "ANTHROPIC_API_KEY")),
}


def _first_env(names: tuple[str, ...]) -> str | None:
    return next((os.environ[n].strip() for n in names if os.environ.get(n, "").strip()), None)


def resolve_judge_config() -> dict | None:
    explicit = (os.environ.get("DIFFEVAL_JUDGE_PROVIDER") or "").strip().lower()
    order = (explicit,) if explicit in _DEFAULTS else ("openai", "google", "anthropic")
    for prov in order:
        model, url, env_vars = _DEFAULTS[prov]
        key = _first_env(env_vars)
        if key or (explicit == "openai" and os.environ.get("DIFFEVAL_JUDGE_BASE_URL")):
            return {"provider": prov, "model": os.environ.get("DIFFEVAL_JUDGE_MODEL") or model, "base_url": (os.environ.get("DIFFEVAL_JUDGE_BASE_URL") or url).rstrip("/"), "api_key": key or "local"}
    return None
