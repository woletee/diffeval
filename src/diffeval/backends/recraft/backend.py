"""Register the Recraft backend."""

from diffeval.backends.api.base import ApiBackend
from diffeval.backends.api.config_base import read_api_config
from diffeval.backends.recraft.call import call_recraft
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS


@register(BACKENDS, "recraft")
class RecraftBackend(ApiBackend):
    description = "Recraft v3/v2 via BYO RECRAFT_API_KEY."

    @staticmethod
    def from_config(config: dict):
        cfg = read_api_config(config, "recraftv3", "https://external.api.recraft.ai/v1", "RECRAFT_BASE_URL")
        return RecraftBackend("recraft", cfg, ("RECRAFT_API_KEY",), call_recraft)
