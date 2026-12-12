"""Map pixel dimensions to provider aspect ratios and standard sizes."""

_RATIOS: tuple[tuple[str, float], ...] = (
    ("1:1", 1.0), ("16:9", 16 / 9), ("9:16", 9 / 16),
    ("4:3", 4 / 3), ("3:4", 3 / 4), ("3:2", 3 / 2), ("2:3", 2 / 3),
)


def aspect_ratio(width: int, height: int, override: str | None = None) -> str:
    if override:
        return override
    target = width / max(height, 1)
    return min(_RATIOS, key=lambda item: abs(item[1] - target))[0]


def openai_size(width: int, height: int) -> str:
    ratio = width / max(height, 1)
    if ratio > 1.2:
        return "1536x1024"
    if ratio < 0.83:
        return "1024x1536"
    return "1024x1024"
