"""diffeval compare runs models in parallel and writes session, markdown, and PNG card."""

import json

from diffeval.cli.main import main


def test_compare_cli_and_card(tmp_path, capsys):
    out = tmp_path / "cmp"
    code = main(["compare", "--suite", "core", "--models", "dummy:a,dummy:b", "--seeds", "0", "--metrics", "vlm_judge", "--output", str(out), "--card"])
    assert code == 0
    sess = json.loads((out / "session.json").read_text(encoding="utf-8"))
    assert sess["status"] == "done" and len(sess["models"]) == 2
    assert (out / "comparison.md").is_file() and (out / "card.png").is_file()
    assert sess["models"][0]["telemetry"]["num_images"] == 4
    assert "diffeval Comparison" in capsys.readouterr().out
