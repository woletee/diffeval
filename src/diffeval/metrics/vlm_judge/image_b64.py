"""Encode a PIL or Sample image into compact base64 JPEG for VLM APIs."""

import base64
import io
from PIL import Image


def encode_pil_b64(img: Image.Image, max_side: int = 1024) -> tuple[str, str]:
    rgb = img.convert("RGB")
    if max(rgb.size) > max_side:
        rgb.thumbnail((max_side, max_side), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    rgb.save(buf, format="JPEG", quality=90)
    return "image/jpeg", base64.b64encode(buf.getvalue()).decode("ascii")


def encode_sample_b64(sample, context, max_side: int = 1024) -> tuple[str, str]:
    img = sample.image if sample.image is not None else Image.open(context.generated_dir / f"{sample.prompt_id}.png")
    return encode_pil_b64(img, max_side)
