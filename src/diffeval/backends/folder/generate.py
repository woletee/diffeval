"""Load PIL images from a folder for each request."""

from pathlib import Path

from PIL import Image

from diffeval.backends.folder.resolve import find_image


def load_batch(root: Path, requests):
    out = []
    for req in requests:
        with Image.open(find_image(root, req.prompt_id, req.seed)) as img:
            rgb = img.convert("RGB")
            if rgb.size != (req.width, req.height):
                rgb = rgb.resize((req.width, req.height), Image.Resampling.BICUBIC)
            out.append(rgb)
    return out
