"""Render a shareable dark-mode PNG comparison card for a multi-model session."""

from pathlib import Path
from PIL import Image, ImageDraw

from diffeval.multi.card_draw import load_font
from diffeval.multi.card_rows import draw_rows


def render_comparison_card(session_dir: Path, session: dict, arena: dict | None = None, prompt_id: str | None = None, seed: int | None = None, out_path: Path | None = None) -> Image.Image:
    models = [m for m in session.get("models", []) if m.get("status") == "done"] or session.get("models", [])
    prompts = [p for p in (session.get("suite") or {}).get("prompts") or [] if not prompt_id or p["id"] == prompt_id][:3]
    sd = int(seed if seed is not None else (session.get("seeds") or [0])[0])
    w, h = 48 + max(1, len(models)) * 256 + max(0, len(models) - 1) * 16, 132 + max(1, len(prompts)) * 340
    canvas = Image.new("RGB", (w, h), (13, 15, 20))
    draw, fonts = ImageDraw.Draw(canvas), (load_font(22), load_font(15), load_font(12))
    elo_map = {r["model_id"]: r for r in (arena or {}).get("leaderboard", [])}
    draw.text((24, 18), f"diffeval · {(session.get('suite') or {}).get('name', session.get('id'))}", fill=(248, 250, 252), font=fonts[0])
    draw.text((24, 46), f"{len(models)} models · seed {sd} · honest local benchmark", fill=(148, 163, 184), font=fonts[2])
    draw_rows(canvas, draw, session_dir, models, prompts, sd, elo_map, fonts)
    draw.text((24, h - 26), "Generated locally with diffeval · github.com/woletee/diffeval", fill=(100, 116, 139), font=fonts[2])
    if out_path:
        canvas.save(out_path, format="PNG")
    return canvas
