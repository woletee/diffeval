"""Build VLM yes/no checklist verification prompts for imgverify."""


def build_checklist_prompt(checklist: list[str], prompt: str | None = None) -> str:
    items = "\n".join(f"{i + 1}. {q}" for i, q in enumerate(checklist))
    ctx = f"Original prompt: {prompt}\n" if prompt else ""
    return (
        f"You are a strict visual QA verifier.\n{ctx}"
        f"Answer every yes/no check for the image strictly truthfully:\n{items}\n"
        'Return ONLY valid JSON: {"checks": [{"question": "...", "passed": true, "reason": "short evidence"}], '
        '"fix_hint": "concrete 1-sentence edit/prompt fix if any check failed, else empty string"}'
    )
