"""Render a session comparison card as PNG or Markdown bytes."""

import io
from pathlib import Path

from diffeval.multi.card_markdown import comparison_markdown
from diffeval.multi.card_png import render_comparison_card
from diffeval.ui.session_api import get_session_bundle


def render_card_bytes(outputs_root: Path, sid: str, query: dict) -> tuple[bytes | None, str]:
    bundle = get_session_bundle(outputs_root, sid)
    if not bundle:
        return None, ""
    if query.get("fmt") == "md":
        return comparison_markdown(bundle["session"], bundle["arena"]).encode("utf-8"), "text/markdown; charset=utf-8"
    seed = int(query["seed"]) if query.get("seed") else None
    img = render_comparison_card(outputs_root / sid, bundle["session"], bundle["arena"], query.get("prompt_id"), seed)
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    return buf.getvalue(), "image/png"
