"""Register the Google (Imagen / Gemini Image) backend."""

from diffeval.backends.api.base import ApiBackend
from diffeval.backends.api.config_base import read_api_config
from diffeval.backends.google.call import call_google
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS


@register(BACKENDS, "google")
class GoogleBackend(ApiBackend):
    description = "Google Imagen & Gemini Image via BYO GEMINI_API_KEY."

    @staticmethod
    def from_config(config: dict):
        cfg = read_api_config(config, "imagen-4.0-generate-001", "https://generativelanguage.googleapis.com/v1beta", "GOOGLE_BASE_URL")
        return GoogleBackend("google", cfg, ("GEMINI_API_KEY", "GOOGLE_API_KEY"), call_google)
