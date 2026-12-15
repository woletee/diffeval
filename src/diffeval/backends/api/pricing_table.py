"""Reference per-image USD price estimates by backend and model prefix."""

MODEL_PRICES: tuple[tuple[str, float], ...] = (
    ("gpt-image-2.6-sunburst", 0.045), ("gpt-image-2.6-flare", 0.03), ("gpt-image-2.5-sunburst", 0.045), ("gpt-image-2.5-flare", 0.03), ("gpt-image-2", 0.04),
    ("gpt-image-1-mini", 0.015), ("gpt-image-1.5", 0.042), ("gpt-image-1", 0.04), ("dall-e-3", 0.04), ("dall-e-2", 0.02),
    ("gemini-nano-banana-3", 0.045), ("gemini-nano-banana-2", 0.035), ("gemini-3.1-flash-image", 0.025), ("gemini-3-pro-image", 0.05),
    ("imagen-4.0-ultra", 0.06), ("imagen-4.0-fast", 0.02), ("imagen-4", 0.04), ("imagen-3", 0.03), ("gemini-2.5-flash-image", 0.039), ("gemini-3", 0.05),
    ("flux-2-max", 0.06), ("flux-2-pro", 0.04), ("flux-2-flex", 0.04), ("flux-2-klein", 0.015),
    ("flux-pro-1.1-ultra", 0.06), ("flux-pro-1.1", 0.04), ("flux-kontext-max", 0.08), ("flux-kontext-pro", 0.04), ("flux-pro", 0.05), ("flux-dev", 0.025), ("flux-schnell", 0.003),
    ("v_3", 0.06), ("v_2_turbo", 0.05), ("v_2", 0.08), ("recraftv3", 0.04), ("recraftv2", 0.022),
)

BACKEND_DEFAULTS: dict[str, float] = {
    "openai": 0.04, "google": 0.04, "bfl": 0.04, "ideogram": 0.06,
    "recraft": 0.04, "fal": 0.035, "replicate": 0.04,
    "comfyui": 0.0, "diffusers": 0.0, "dummy": 0.0, "folder": 0.0,
}
