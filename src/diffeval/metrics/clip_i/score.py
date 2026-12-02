"""CLIP ViT-B/32 image-to-image cosine similarity."""

from diffeval.metrics.clip.features import features
from diffeval.metrics.clip.load import load_clip
from diffeval.metrics.ok import ok
from diffeval.metrics.paired.ref_image import paired_images
from diffeval.metrics.skipped import skipped

MODEL = "openai/clip-vit-base-patch32"


def score_clip_i(samples, context, protocol: dict):
    pairs = [p for p in (paired_images(s, context) for s in samples) if p is not None]
    if not pairs:
        return skipped("clip_i", "no target_image or input_image", True, protocol)
    loaded = load_clip(MODEL)
    if loaded is None:
        return skipped("clip_i", "missing metrics extra", True, protocol)
    model, proc = loaded[0].to(context.device), loaded[1]
    blank = [""] * len(pairs)
    gf, _ = features(model, proc, [g for g, _ in pairs], blank, context.device)
    rf, _ = features(model, proc, [r for _, r in pairs], blank, context.device)
    return ok("clip_i", float((gf * rf).sum(dim=-1).mean().item()), True, protocol)
