"""Open and resize the conditioning input image for one request."""

from pathlib import Path

from PIL import Image


def open_input_image(req):
    meta = req.meta or {}
    raw = meta.get("input_image")
    if not raw:
        raise ValueError(f"prompt {req.prompt_id} is missing meta.input_image")
    path = Path(raw)
    with Image.open(path) as img:
        rgb = img.convert("RGB")
        if rgb.size != (req.width, req.height):
            rgb = rgb.resize((req.width, req.height), Image.Resampling.BICUBIC)
        return rgb
