"""Register the Replicate backend."""

from diffeval.backends.api.base import ApiBackend
from diffeval.backends.api.config_base import read_api_config
from diffeval.backends.replicate.call import call_replicate
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS


@register(BACKENDS, "replicate")
class ReplicateBackend(ApiBackend):
    description = "Replicate hosted image models via BYO REPLICATE_API_TOKEN."

    @staticmethod
    def from_config(config: dict):
        cfg = read_api_config(config, "black-forest-labs/flux-1.1-pro", "https://api.replicate.com/v1", "REPLICATE_BASE_URL")
        return ReplicateBackend("replicate", cfg, ("REPLICATE_API_TOKEN", "REPLICATE_API_KEY"), call_replicate)
