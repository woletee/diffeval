"""CLIP ViT-B/32 image-to-image cosine similarity."""

from diffeval.metrics.clip.load import load_clip
from diffeval.metrics.ok import ok
from diffeval.metrics.paired.ref_image import paired_images
from diffeval.metrics.skipped import skipped

MODEL = "openai/clip-vit-base-patch32"


def _embed(model, processor, images, device):
    import torch
    with torch.no_grad():
        feats = model.get_image_features(**processor(images=images, return_tensors="pt").to(device))
    return feats / feats.norm(dim=-1, keepdim=True)


def score_clip_i(samples, context, protocol: dict):
    pairs = [p for p in (paired_images(s, context) for s in samples) if p is not None]
    if not pairs:
        return skipped("clip_i", "no target_image or input_image", True, protocol)
    loaded = load_clip(MODEL)
    if loaded is None:
        return skipped("clip_i", "missing metrics extra", True, protocol)
    model, proc = loaded[0].to(context.device), loaded[1]
    gf, rf = _embed(model, proc, [g for g, _ in pairs], context.device), _embed(model, proc, [r for _, r in pairs], context.device)
    return ok("clip_i", float((gf * rf).sum(dim=-1).mean().item()), True, protocol)
