"""Parse yes/no checklist responses and compute pass_rate plus retry/done/stop hints."""

import json
import re


def parse_checklist(raw: str, checklist: list[str], threshold: float, attempt: int, max_retries: int) -> dict:
    cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw.strip(), flags=re.I)
    match = re.search(r"\{.*\}", cleaned, flags=re.S)
    data = json.loads(match.group(0) if match else cleaned)
    raw_checks = data.get("checks") or []
    checks = []
    for i, q in enumerate(checklist):
        item = raw_checks[i] if i < len(raw_checks) and isinstance(raw_checks[i], dict) else {}
        checks.append({"question": q, "passed": bool(item.get("passed", False)), "reason": str(item.get("reason") or "").strip()})
    passed_n = sum(1 for c in checks if c["passed"])
    rate = round(passed_n / max(1, len(checks)), 4)
    ok = rate >= float(threshold)
    action = "done" if ok else ("stop" if attempt >= max_retries else "retry")
    return {"status": "ok", "passed": ok, "pass_rate": rate, "passed_count": passed_n, "total_count": len(checks), "action": action, "fix_hint": "" if ok else str(data.get("fix_hint") or "").strip(), "checks": checks}
