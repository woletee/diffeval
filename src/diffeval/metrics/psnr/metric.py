"""Register paired PSNR metric."""

from diffeval.metrics.ok import ok
from diffeval.metrics.paired.ref_image import paired_images
from diffeval.metrics.psnr.formula import psnr_pair
from diffeval.metrics.skipped import skipped
from diffeval.registry.register import register
from diffeval.registry.tables import METRICS

PROTOCOL = {"formula": "10 * log10(255^2 / MSE)", "max_identical": 100.0, "reference": "target_image or input_image"}


@register(METRICS, "psnr")
class PsnrMetric:
    name = "psnr"
    description = "Paired PSNR (dB) against target_image or input_image."
    higher_is_better = True
    requires_references = True
    protocol = PROTOCOL

    def compute(self, samples, context):
        pairs = [paired_images(s, context) for s in samples]
        valid = [p for p in pairs if p is not None]
        if not valid:
            return skipped(self.name, "no target_image or input_image", self.higher_is_better, self.protocol)
        return ok(self.name, sum(psnr_pair(g, r) for g, r in valid) / len(valid), self.higher_is_better, self.protocol)
