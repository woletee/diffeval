"""Register the Ideogram backend."""

from diffeval.backends.api.base import ApiBackend
from diffeval.backends.api.config_base import read_api_config
from diffeval.backends.ideogram.call import call_ideogram
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS


@register(BACKENDS, "ideogram")
class IdeogramBackend(ApiBackend):
    description = "Ideogram v3/v2 via BYO IDEOGRAM_API_KEY."

    @staticmethod
    def from_config(config: dict):
        cfg = read_api_config(config, "V_3", "https://api.ideogram.ai", "IDEOGRAM_BASE_URL")
        return IdeogramBackend("ideogram", cfg, ("IDEOGRAM_API_KEY",), call_ideogram)
