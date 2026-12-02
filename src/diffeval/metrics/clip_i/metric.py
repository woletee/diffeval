"""Register clip_i paired image-to-image CLIP similarity."""

from diffeval.metrics.clip_i.score import MODEL, score_clip_i
from diffeval.registry.register import register
from diffeval.registry.tables import METRICS

PROTOCOL = {"model": MODEL, "formula": "mean cosine similarity(CLIP(gen), CLIP(ref))", "reference": "target_image or input_image"}


@register(METRICS, "clip_i")
class ClipImageMetric:
    name = "clip_i"
    description = "CLIP ViT-B/32 image-to-image cosine similarity."
    higher_is_better = True
    requires_references = True
    protocol = PROTOCOL

    def compute(self, samples, context):
        return score_clip_i(samples, context, self.protocol)
