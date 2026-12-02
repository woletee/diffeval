"""Register the diffusers image-to-image backend."""

from diffeval.backends.diffusers.describe import describe as describe_diffusers
from diffeval.backends.img2img.generate import generate_i2i
from diffeval.backends.img2img.load import prepare_i2i
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS


@register(BACKENDS, "img2img")
class Img2ImgBackend:
    description = "Diffusers image-to-image and instruction-editing pipelines."

    def __init__(self, config: dict):
        self.config, self.state = dict(config), None

    def prepare(self) -> None:
        self.state = prepare_i2i(self.config)

    def generate(self, requests):
        return generate_i2i(self.state, requests)

    def describe(self) -> dict:
        return {**describe_diffusers(self.config, self.state), "name": "img2img"}

    @staticmethod
    def from_config(config: dict):
        return Img2ImgBackend(config)
