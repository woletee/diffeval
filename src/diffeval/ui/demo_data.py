"""Static showcase prompts, model specs, and Blind Arena votes for diffeval ui --demo."""

DEMO_PROMPTS = (
    {"id": "swiss_poster", "prompt": "Minimalist Swiss exhibition poster reading 'DIFFEVAL 2026' in bold black grotesk on warm archival paper", "negative_prompt": None},
    {"id": "neon_ramen", "prompt": "Rainy Tokyo alleyway at night with a glowing neon sign clearly reading 'OPEN 24H RAMEN' above a wooden doorway, 35mm film", "negative_prompt": None},
    {"id": "running_shoe", "prompt": "Studio product photo of a matte obsidian knit running shoe on wet basalt stone, crisp rim light", "negative_prompt": None},
)

DEMO_MODELS = (
    ("gpt-image-2-6-flare", "GPT Image 2.6 Flare", "openai", 5.8, 0.012, 0.95, {"prompt_adherence": 0.96, "text_rendering": 0.98, "style_brand": 0.91}),
    ("gemini-nano-banana-3", "Nano Banana 3", "google", 4.1, 0.035, 0.92, {"prompt_adherence": 0.94, "text_rendering": 0.93, "style_brand": 0.89}),
    ("flux-2-pro", "FLUX.2 Pro", "bfl", 3.3, 0.04, 0.9, {"prompt_adherence": 0.91, "text_rendering": 0.92, "style_brand": 0.87}),
)

DEMO_VOTES = (
    ("gpt-image-2-6-flare", "flux-2-pro", "swiss_poster", "left"),
    ("gemini-nano-banana-3", "flux-2-pro", "neon_ramen", "left"),
    ("gpt-image-2-6-flare", "gemini-nano-banana-3", "neon_ramen", "left"),
    ("flux-2-pro", "gpt-image-2-6-flare", "running_shoe", "tie"),
)
