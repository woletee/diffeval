"""Build a Suite from a named suite/path or ad-hoc prompts + brand brief."""

from diffeval.multi.prompt_item import build_prompt_item
from diffeval.tasks.resolve import resolve
from diffeval.types.suite import Suite


def suite_from_payload(data: dict) -> Suite:
    if data.get("suite") and not data.get("prompts"):
        return resolve(str(data["suite"]))
    raw = data.get("prompts") or []
    if not raw:
        return resolve("core")
    brief, rubric = data.get("brand_brief") or None, data.get("rubric") or None
    prompts = tuple(p for i, item in enumerate(raw) if (p := build_prompt_item(item, i, brief, rubric)) is not None)
    seeds = tuple(int(s) for s in (data.get("seeds") or [0]))
    metrics = tuple(str(m) for m in (data.get("metrics") or ["vlm_judge"]))
    return Suite(str(data.get("name") or "custom"), str(data.get("description") or ""), prompts, seeds, int(data.get("width") or 1024), int(data.get("height") or 1024), metrics, None, None, None, "ui")
