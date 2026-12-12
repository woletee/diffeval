"""Draw prompt rows of model tiles onto the PNG comparison card canvas."""

from diffeval.multi.card_badge import tile_badge
from diffeval.multi.card_draw import draw_tile
from diffeval.multi.sample_path import sample_image_path


def draw_rows(canvas, draw, session_dir, models, prompts, sd, elo_map, fonts) -> None:
    for ri, pr in enumerate(prompts):
        y0 = 72 + ri * 340
        draw.text((24, y0), f"{pr['id']}: {pr['prompt'][:96]}", fill=(203, 213, 225), font=fonts[2])
        for ci, m in enumerate(models):
            img = sample_image_path(session_dir, m, pr["id"], sd)
            draw_tile(canvas, draw, 24 + ci * 272, y0 + 20, 256, img, m.get("label", m["id"]), tile_badge(m, elo_map), fonts)
