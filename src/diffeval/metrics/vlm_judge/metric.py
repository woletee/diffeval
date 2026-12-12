"""Register the configurable VLM-as-a-Judge rubric metric."""

from diffeval.metrics.vlm_judge.protocol import PROTOCOL
from diffeval.metrics.vlm_judge.score import score_seed
from diffeval.registry.register import register
from diffeval.registry.tables import METRICS


@register(METRICS, "vlm_judge")
class VLMJudge:
    name = "vlm_judge"
    description = "VLM-as-a-Judge rubric scoring (prompt adherence, text rendering, style/brand)."
    higher_is_better = True
    requires_references = False
    protocol = PROTOCOL

    def compute(self, samples, context):
        return score_seed(samples, context, self.protocol)
