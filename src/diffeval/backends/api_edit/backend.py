"""Register the BYO-key cloud image editing backend (api_edit)."""

from diffeval.backends.api.base import ApiBackend
from diffeval.backends.api.config_base import read_api_config
from diffeval.backends.api_edit.call import call_provider_edit
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS

_ENVS = {"openai": ("OPENAI_API_KEY",), "google": ("GEMINI_API_KEY", "GOOGLE_API_KEY"), "bfl": ("BFL_API_KEY",), "fal": ("FAL_KEY", "FAL_API_KEY"), "replicate": ("REPLICATE_API_TOKEN", "REPLICATE_API_KEY")}


@register(BACKENDS, "api_edit")
class ApiEditBackend(ApiBackend):
    description = "Cloud image editing (Kontext, GPT Image Edit, Gemini Edit, fal, Replicate)."

    @staticmethod
    def from_config(config: dict):
        spec = str(config.get("pipeline") or "bfl:flux-kontext-pro")
        prov, _, model = spec.partition(":")
        cfg = read_api_config(config, model or spec, "https://api.bfl.ai/v1")
        cfg["provider"], cfg["model"] = (prov, model) if model else ("bfl", spec)
        return ApiEditBackend("api_edit", cfg, _ENVS.get(cfg["provider"], ("BFL_API_KEY",)), call_provider_edit)
