"""Build the structured JSON prompt sent to the VLM judge."""


def build_judge_prompt(prompt: str, criteria: list[dict], brief: str | None = None) -> str:
    lines = [f"- {c['name']}: {c.get('description', c['name'])}" for c in criteria]
    keys = ", ".join(f'"{c["name"]}": 1..5 or null' for c in criteria)
    extra = f"\nBrand / style brief: {brief}\n" if brief else "\n"
    return (
        "You are an impartial visual evaluation judge. Score the generated image against the prompt.\n"
        f"Prompt: {prompt}{extra}"
        "Criteria (integer 1=poor to 5=excellent, or null ONLY when strictly N/A):\n"
        + "\n".join(lines)
        + f'\nReturn ONLY valid JSON: {{"scores": {{{keys}}}, "rationale": "concise 1-sentence justification"}}'
    )
