"""Score a single generated sample with the VLM judge."""

from diffeval.metrics.vlm_judge.image_b64 import encode_sample_b64
from diffeval.metrics.vlm_judge.parse import parse_judge_json
from diffeval.metrics.vlm_judge.prompt_text import build_judge_prompt
from diffeval.metrics.vlm_judge.providers import call_vlm
from diffeval.metrics.vlm_judge.rubric import resolve_rubric


def judge_one(sample, context, cfg: dict) -> dict:
    criteria, brief = resolve_rubric(sample.meta)
    mime, b64 = encode_sample_b64(sample, context)
    prompt = build_judge_prompt(sample.prompt, criteria, brief)
    parsed = parse_judge_json(call_vlm(cfg, prompt, mime, b64), [c["name"] for c in criteria])
    return {"prompt_id": sample.prompt_id, **parsed}
