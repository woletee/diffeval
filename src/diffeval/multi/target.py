"""Slugify helper and ModelTarget dataclass."""

from dataclasses import dataclass, field
import re


def slugify(text: str) -> str:
    clean = re.sub(r"[^A-Za-z0-9_-]+", "-", text.strip()).strip("-")
    return clean[:48] or "model"


@dataclass(frozen=True)
class ModelTarget:
    id: str
    label: str
    backend: str
    config: dict = field(default_factory=dict)
