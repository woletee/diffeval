"""Register the universal folder backend for pre-generated images."""

from pathlib import Path

from diffeval.backends.folder.generate import load_batch
from diffeval.backends.noop_prepare import prepare as noop
from diffeval.registry.register import register
from diffeval.registry.tables import BACKENDS


@register(BACKENDS, "folder")
class FolderBackend:
    description = "Score pre-generated images from any model directory."

    def __init__(self, root: Path):
        self.root = root

    def prepare(self) -> None:
        noop()

    def generate(self, requests):
        return load_batch(self.root, requests)

    def describe(self) -> dict:
        return {"name": "folder", "pipeline": str(self.root), "device": "cpu", "attention_backend": "none", "batch_size": 1}

    @staticmethod
    def from_config(config: dict):
        return FolderBackend(Path(config["pipeline"]))
