"""Register the imgverify VLM yes/no checklist verifier plugin."""

from pathlib import Path
from PIL import Image

from diffeval.metrics.vlm_judge.config import resolve_judge_config
from diffeval.metrics.vlm_judge.image_b64 import encode_pil_b64
from diffeval.metrics.vlm_judge.providers import call_vlm
from diffeval.registry.register import register
from diffeval.registry.tables import VERIFIERS
from diffeval.verifiers.checklist_parse import parse_checklist
from diffeval.verifiers.checklist_prompt import build_checklist_prompt


@register(VERIFIERS, "imgverify")
class ImgVerifyGate:
    description = "VLM yes/no checklist verifier with retry/done/stop hints and CI gates."

    @staticmethod
    def verify(image: Image.Image | str | Path, checklist: list[str], prompt: str | None = None, threshold: float = 1.0, attempt: int = 1, max_retries: int = 3, cfg: dict | None = None) -> dict:
        vlm = cfg or resolve_judge_config()
        if not vlm:
            return {"status": "skipped", "passed": False, "pass_rate": 0.0, "action": "stop", "reason": "No VLM API key configured.", "checks": []}
        mime, b64 = encode_pil_b64(image if isinstance(image, Image.Image) else Image.open(image))
        raw = call_vlm(vlm, build_checklist_prompt(checklist, prompt), mime, b64)
        return {**parse_checklist(raw, checklist, threshold, attempt, max_retries), "provider": vlm["provider"], "model": vlm["model"]}
