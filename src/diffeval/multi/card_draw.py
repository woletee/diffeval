"""Font loader, badge formatter, and tile drawer for PNG comparison cards."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont


def load_font(size: int) -> ImageFont.ImageFont:
    for name in ("DejaVuSans-Bold.ttf", "DejaVuSans.ttf", "arial.ttf", "segoeui.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def draw_tile(canvas: Image.Image, draw: ImageDraw.ImageDraw, x: int, y: int, tile: int, img_path: Path | None, label: str, sub: str, fonts: tuple) -> None:
    draw.rounded_rectangle([x, y, x + tile, y + tile + 56], radius=10, fill=(24, 26, 33), outline=(48, 52, 66), width=1)
    if img_path and img_path.is_file():
        with Image.open(img_path) as im:
            canvas.paste(im.convert("RGB").resize((tile - 12, tile - 12), Image.Resampling.LANCZOS), (x + 6, y + 6))
    draw.text((x + 10, y + tile + 6), label[:26], fill=(242, 244, 248), font=fonts[1])
    draw.text((x + 10, y + tile + 30), sub[:34], fill=(148, 163, 184), font=fonts[2])
