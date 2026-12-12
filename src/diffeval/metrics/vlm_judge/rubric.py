"""Default and configurable VLM rubric criteria."""

import json
import os

DEFAULT_RUBRIC = [
    {"name": "prompt_adherence", "description": "Faithfulness to every subject, attribute, count, and composition detail in the prompt."},
    {"name": "text_rendering", "description": "Spelling, legibility, and placement of requested text (return null if prompt asks for no text)."},
    {"name": "style_brand", "description": "Visual craft, aesthetic coherence, and alignment with requested style or brand brief."},
]


def parse_rubric(raw) -> list[dict]:
    if not raw:
        return list(DEFAULT_RUBRIC)
    if isinstance(raw, str):
        text = raw.strip()
        raw = json.loads(text) if text.startswith("[") else [{"name": s.strip(), "description": f"Score quality of {s.strip()}."} for s in text.split(",") if s.strip()]
    return [item if isinstance(item, dict) else {"name": str(item), "description": str(item)} for item in raw]


def resolve_rubric(sample_meta: dict | None = None) -> tuple[list[dict], str | None]:
    meta = sample_meta or {}
    return parse_rubric(meta.get("rubric") or os.environ.get("DIFFEVAL_JUDGE_RUBRIC")), meta.get("brand_brief") or os.environ.get("DIFFEVAL_JUDGE_BRIEF") or None
