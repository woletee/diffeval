"""Curated catalog of big-model API and local presets for the UI and CLI."""

MODEL_PRESETS: list[dict] = [
    {"id": "openai-gpt-image-2-6-flare", "label": "GPT Image 2.6 Flare", "provider": "OpenAI", "backend": "openai", "pipeline": "gpt-image-2.6-flare", "env": ["OPENAI_API_KEY"], "cost": 0.03},
    {"id": "openai-gpt-image-2-6-sunburst", "label": "GPT Image 2.6 Sunburst", "provider": "OpenAI", "backend": "openai", "pipeline": "gpt-image-2.6-sunburst", "env": ["OPENAI_API_KEY"], "cost": 0.045},
    {"id": "google-nano-banana-3", "label": "Nano Banana 3", "provider": "Google", "backend": "google", "pipeline": "gemini-nano-banana-3", "env": ["GEMINI_API_KEY", "GOOGLE_API_KEY"], "cost": 0.045},
    {"id": "google-gemini-3-1-image", "label": "Gemini 3.1 Flash Image", "provider": "Google", "backend": "google", "pipeline": "gemini-3.1-flash-image", "env": ["GEMINI_API_KEY", "GOOGLE_API_KEY"], "cost": 0.025},
    {"id": "bfl-flux-2-pro", "label": "FLUX.2 Pro", "provider": "Black Forest Labs", "backend": "bfl", "pipeline": "flux-2-pro", "env": ["BFL_API_KEY"], "cost": 0.04},
    {"id": "bfl-flux-2-max", "label": "FLUX.2 Max", "provider": "Black Forest Labs", "backend": "bfl", "pipeline": "flux-2-max", "env": ["BFL_API_KEY"], "cost": 0.06},
    {"id": "ideogram-v3", "label": "Ideogram v3", "provider": "Ideogram", "backend": "ideogram", "pipeline": "V_3", "env": ["IDEOGRAM_API_KEY"], "cost": 0.06},
    {"id": "recraft-v3", "label": "Recraft v3", "provider": "Recraft", "backend": "recraft", "pipeline": "recraftv3", "env": ["RECRAFT_API_KEY"], "cost": 0.04},
    {"id": "fal-flux-pro", "label": "fal.ai FLUX Pro", "provider": "fal.ai", "backend": "fal", "pipeline": "fal-ai/flux-pro/v1.1", "env": ["FAL_KEY", "FAL_API_KEY"], "cost": 0.04},
    {"id": "replicate-flux-pro", "label": "Replicate FLUX 1.1 Pro", "provider": "Replicate", "backend": "replicate", "pipeline": "black-forest-labs/flux-1.1-pro", "env": ["REPLICATE_API_TOKEN"], "cost": 0.04},
    {"id": "comfyui-local", "label": "ComfyUI Local", "provider": "Local", "backend": "comfyui", "pipeline": "v1-5-pruned-emaonly.safetensors", "env": [], "cost": 0.0},
    {"id": "diffusers-local", "label": "Diffusers Local / LoRA", "provider": "Local", "backend": "diffusers", "pipeline": "stabilityai/sd-turbo", "env": [], "cost": 0.0},
    {"id": "dummy-a", "label": "Dummy Smoke A", "provider": "Local CPU", "backend": "dummy", "pipeline": "dummy-a", "env": [], "cost": 0.0},
    {"id": "dummy-b", "label": "Dummy Smoke B", "provider": "Local CPU", "backend": "dummy", "pipeline": "dummy-b", "env": [], "cost": 0.0},
]
