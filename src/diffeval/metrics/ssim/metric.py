"""Register paired SSIM metric."""

from diffeval.metrics.ok import ok
from diffeval.metrics.paired.ref_image import paired_images
from diffeval.metrics.skipped import skipped
from diffeval.metrics.ssim.formula import ssim_pair
from diffeval.registry.register import register
from diffeval.registry.tables import METRICS

PROTOCOL = {"formula": "Wang et al. (2004) 8x8 block SSIM, L=255", "reference": "target_image or input_image"}


@register(METRICS, "ssim")
class SsimMetric:
    name = "ssim"
    description = "Paired SSIM against target_image or input_image."
    higher_is_better = True
    requires_references = True
    protocol = PROTOCOL

    def compute(self, samples, context):
        pairs = [paired_images(s, context) for s in samples]
        valid = [p for p in pairs if p is not None]
        if not valid:
            return skipped(self.name, "no target_image or input_image", self.higher_is_better, self.protocol)
        return ok(self.name, sum(ssim_pair(g, r) for g, r in valid) / len(valid), self.higher_is_better, self.protocol)
