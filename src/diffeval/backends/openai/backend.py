"""Register the OpenAI (GPT Image / DALL-E) backend."""

from diffeval.backends.api.base import ApiBackend
from diffeval.backends.api.config_base import read_api_config
from diffeval.backends.openai.call import call_openai
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS


@register(BACKENDS, "openai")
class OpenAIBackend(ApiBackend):
    description = "OpenAI GPT Image & DALL-E via BYO OPENAI_API_KEY."

    @staticmethod
    def from_config(config: dict):
        cfg = read_api_config(config, "gpt-image-2.6-flare", "https://api.openai.com/v1", "OPENAI_BASE_URL")
        return OpenAIBackend("openai", cfg, ("OPENAI_API_KEY",), call_openai)
