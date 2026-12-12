"""Register the fal.ai backend."""

from diffeval.backends.api.base import ApiBackend
from diffeval.backends.api.config_base import read_api_config
from diffeval.backends.fal.call import call_fal
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS


@register(BACKENDS, "fal")
class FalBackend(ApiBackend):
    description = "fal.ai hosted image models via BYO FAL_KEY."

    @staticmethod
    def from_config(config: dict):
        cfg = read_api_config(config, "fal-ai/flux-pro/v1.1", "https://fal.run", "FAL_BASE_URL")
        return FalBackend("fal", cfg, ("FAL_KEY", "FAL_API_KEY"), call_fal)
