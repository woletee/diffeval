"""Load PIL images from a folder as Sample objects."""

from pathlib import Path

from PIL import Image

from diffeval.backends.folder.resolve import find_image
from diffeval.types.sample import Sample


def _one(root: Path, req) -> Sample:
    with Image.open(find_image(root, req.prompt_id, req.seed)) as img:
        rgb = img.convert("RGB")
        if rgb.size != (req.width, req.height):
            rgb = rgb.resize((req.width, req.height), Image.Resampling.BICUBIC)
    return Sample(req.prompt_id, req.prompt, req.seed, req.width, req.height, rgb, None, req.negative_prompt, req.meta)


def load_batch(root: Path, requests):
    return [_one(root, req) for req in requests]
