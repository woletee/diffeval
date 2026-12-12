"""Convert one raw UI prompt item into a Prompt dataclass."""

from diffeval.multi.target import slugify
from diffeval.types.prompt import Prompt


def build_prompt_item(item, index: int, brief: str | None, rubric) -> Prompt | None:
    text = item.strip() if isinstance(item, str) else str(item.get("prompt", "")).strip()
    if not text:
        return None
    is_dict = isinstance(item, dict)
    pid = slugify(item.get("id", f"p{index + 1}") if is_dict else f"p{index + 1}")
    neg = item.get("negative_prompt") if is_dict else None
    meta = dict(item.get("meta") or {}) if is_dict else {}
    if brief:
        meta.setdefault("brand_brief", brief)
    if rubric:
        meta.setdefault("rubric", rubric)
    return Prompt(pid, text, neg, meta or None)
