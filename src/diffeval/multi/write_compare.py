"""Write Markdown scorecard and optional PNG card for a compare session."""

from pathlib import Path

from diffeval.multi.card_markdown import comparison_markdown
from diffeval.multi.card_png import render_comparison_card


def write_compare_artifacts(folder: Path, session: dict, make_card: bool) -> str:
    md = comparison_markdown(session)
    (folder / "comparison.md").write_text(md, encoding="utf-8")
    if make_card:
        render_comparison_card(folder, session, out_path=folder / "card.png")
    return md
