"""Resolve paired generated and reference RGB images for one sample."""

from pathlib import Path

from PIL import Image


def _load_rgb(path: Path, size: tuple[int, int]):
    with Image.open(path) as img:
        rgb = img.convert("RGB")
        return rgb if rgb.size == size else rgb.resize(size, Image.Resampling.BICUBIC)


def paired_images(sample, context):
    meta = sample.meta or {}
    raw = meta.get("target_image") or meta.get("input_image")
    ref_path = Path(raw) if raw else (Path(context.reference_dir) / f"{sample.prompt_id}.png" if context.reference_dir else None)
    if ref_path is None or not ref_path.is_file():
        return None
    gen_path = context.generated_dir / Path(sample.path).name if sample.path else context.generated_dir / f"{sample.prompt_id}.png"
    gen = sample.image.convert("RGB") if sample.image is not None else Image.open(gen_path).convert("RGB")
    return gen, _load_rgb(ref_path, gen.size)
