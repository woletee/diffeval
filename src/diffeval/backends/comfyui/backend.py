"""Register the local ComfyUI backend."""

from diffeval.backends.api.base import ApiBackend
from diffeval.backends.api.config_base import read_api_config
from diffeval.backends.comfyui.call import call_comfyui
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS


@register(BACKENDS, "comfyui")
class ComfyUIBackend(ApiBackend):
    description = "Local ComfyUI workflow server (default http://127.0.0.1:8188)."

    @staticmethod
    def from_config(config: dict):
        cfg = read_api_config(config, "v1-5-pruned-emaonly.safetensors", "http://127.0.0.1:8188", "COMFYUI_URL", default_concurrency=1)
        return ComfyUIBackend("comfyui", cfg, (), call_comfyui, device="comfyui", require_key=False)
