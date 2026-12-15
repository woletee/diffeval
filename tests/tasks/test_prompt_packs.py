"""Curated real-world prompt packs register cleanly and load valid suites."""

from diffeval.cli.main import main
from diffeval.registry.tables import TASKS


def test_curated_prompt_packs(capsys):
    expected = ("typography", "ecommerce", "ui_design", "brand_logos", "photorealism", "video_physics", "core")
    assert set(expected) <= set(TASKS)
    for name in expected:
        suite = TASKS[name].load()
        assert suite.name == name and len(suite.prompts) >= 4
    assert main(["list", "tasks"]) == 0
    out = capsys.readouterr().out
    assert all(name in out for name in expected)
