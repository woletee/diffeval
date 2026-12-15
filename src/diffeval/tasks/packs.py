"""Register curated real-world community prompt packs."""

from diffeval.registry.register import register
from diffeval.registry.tables import TASKS
from diffeval.tasks.load_bundled import load_bundled

_PACKS = (
    ("typography", "Text rendering, spelling, kerning, and layout stress test."),
    ("ecommerce", "Commercial studio product photography and lighting consistency."),
    ("ui_design", "Developer, SaaS hero visuals, icons, and product illustrations."),
    ("brand_logos", "Minimalist vector marks, monograms, and brand identity emblems."),
    ("photorealism", "Natural lighting, anatomy, hands, and documentary realism."),
    ("video_physics", "Temporal motion, fluid physics, and camera tracking video prompts."),
)


def _pack(filename: str, desc: str):
    return type("Pack", (), {"description": desc, "load": staticmethod(lambda: load_bundled(filename))})()


for _name, _desc in _PACKS:
    register(TASKS, _name)(_pack(f"{_name}.yaml", _desc))
