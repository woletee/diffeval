"""Default model target auto-selection from configured BYO API keys."""

import os

_AUTO_MAP = (
    ("OPENAI_API_KEY", "openai:gpt-image-1"),
    ("GEMINI_API_KEY", "google:imagen-4.0-generate-001"),
    ("GOOGLE_API_KEY", "google:imagen-4.0-generate-001"),
    ("BFL_API_KEY", "bfl:flux-pro-1.1"),
    ("IDEOGRAM_API_KEY", "ideogram:V_3"),
    ("RECRAFT_API_KEY", "recraft:recraftv3"),
    ("FAL_KEY", "fal:fal-ai/flux-pro/v1.1"),
    ("REPLICATE_API_TOKEN", "replicate:black-forest-labs/flux-1.1-pro"),
)


def default_models() -> list[str]:
    found = []
    for env, spec in _AUTO_MAP:
        if os.environ.get(env, "").strip() and spec not in found:
            found.append(spec)
    return found[:4] if found else ["dummy:a", "dummy:b"]
