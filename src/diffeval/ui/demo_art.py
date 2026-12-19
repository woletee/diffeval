"""Render crisp procedural showcase preview PNGs for diffeval ui --demo."""

from pathlib import Path
from PIL import Image, ImageDraw

_PALETTES = (((18, 19, 23), (229, 83, 61), (244, 240, 232)), ((14, 22, 28), (56, 189, 248), (245, 158, 11)), ((242, 240, 234), (20, 20, 24), (217, 56, 30)))


def render_demo_tile(path: Path, prompt_idx: int, model_idx: int, tag: str) -> None:
    bg, accent, ink = _PALETTES[(prompt_idx + model_idx) % len(_PALETTES)]
    im = Image.new("RGB", (384, 384), bg)
    draw = ImageDraw.Draw(im)
    line = tuple(min(255, c + 12) if bg[0] < 128 else max(0, c - 14) for c in bg)
    for g in range(48, 384, 48):
        draw.line((g, 0, g, 384), fill=line), draw.line((0, g, 384, g), fill=line)
    ox = 54 + (model_idx * 24)
    draw.rounded_rectangle((ox, 68, ox + 150, 238), radius=14, fill=ink)
    draw.ellipse((196 - model_idx * 14, 112 + prompt_idx * 12, 318 - model_idx * 14, 234 + prompt_idx * 12), fill=accent)
    draw.rectangle((48, 286, 336, 290), fill=ink)
    draw.text((48, 308), tag, fill=ink)
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, format="PNG")
