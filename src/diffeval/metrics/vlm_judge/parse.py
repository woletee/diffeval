"""Parse and normalize structured VLM judge JSON responses to [0, 1]."""

import json
import re


def _extract_json(text: str) -> dict:
    cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", text.strip(), flags=re.IGNORECASE | re.DOTALL)
    match = re.search(r"\{.*\}", cleaned, flags=re.DOTALL)
    return json.loads(match.group(0) if match else cleaned)


def parse_judge_json(raw_text: str, criteria_names: list[str]) -> dict:
    data = _extract_json(raw_text)
    raw_scores = data.get("scores") if isinstance(data.get("scores"), dict) else data
    norm = {}
    for name in criteria_names:
        val = raw_scores.get(name)
        norm[name] = None if val is None else round((max(1.0, min(5.0, float(val))) - 1.0) / 4.0, 4)
    vals = [v for v in norm.values() if v is not None]
    mean = round(sum(vals) / len(vals), 4) if vals else 0.0
    return {"overall": mean, "criteria": norm, "rationale": str(data.get("rationale") or "").strip()}
