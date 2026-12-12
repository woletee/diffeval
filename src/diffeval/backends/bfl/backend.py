"""Register the Black Forest Labs (FLUX) backend."""

from diffeval.backends.api.base import ApiBackend
from diffeval.backends.api.config_base import read_api_config
from diffeval.backends.bfl.call import call_bfl
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS


@register(BACKENDS, "bfl")
class BFLBackend(ApiBackend):
    description = "Black Forest Labs FLUX via BYO BFL_API_KEY."

    @staticmethod
    def from_config(config: dict):
        cfg = read_api_config(config, "flux-pro-1.1", "https://api.bfl.ai/v1", "BFL_BASE_URL")
        return BFLBackend("bfl", cfg, ("BFL_API_KEY",), call_bfl)
