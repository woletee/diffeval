"""Protocol metadata for vlm_judge."""

PROTOCOL = {
    "name": "vlm_judge",
    "scale": "1-5 rubric ratings normalized via (s - 1) / 4 to [0, 1]",
    "default_criteria": ["prompt_adherence", "text_rendering", "style_brand"],
    "providers": ["openai", "google", "anthropic", "openai_compat"],
    "env_vars": ["DIFFEVAL_JUDGE_PROVIDER", "DIFFEVAL_JUDGE_MODEL", "DIFFEVAL_JUDGE_RUBRIC", "DIFFEVAL_JUDGE_BRIEF"],
}
