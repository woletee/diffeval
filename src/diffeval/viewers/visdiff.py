"""Register the visdiff visual diff viewer (Swipe, Blink, 1x-20x Heatmap, Worst-First)."""

from pathlib import Path
from PIL import Image

from diffeval.registry.register import register
from diffeval.registry.tables import VIEWERS
from diffeval.viewers.visdiff_heatmap import diff_heatmap
from diffeval.viewers.visdiff_math import diff_stats


def _open(img: Image.Image | str | Path) -> Image.Image:
    return img if isinstance(img, Image.Image) else Image.open(img)


@register(VIEWERS, "visdiff")
class VisDiffViewer:
    description = "Swipe slider, Blink toggle, 1x-20x diff heatmap, and Worst-First ranking."
    modes = ("swipe", "blink", "heatmap", "grid")

    @staticmethod
    def compare(left, right, gain: float = 4.0) -> dict:
        la, rb = _open(left), _open(right)
        return {"stats": diff_stats(la, rb), "heatmap": diff_heatmap(la, rb, gain), "gain": float(gain)}

    @staticmethod
    def rank_worst_first(pairs: list[tuple[str, Image.Image | str | Path, Image.Image | str | Path]]) -> list[dict]:
        rows = [{"id": pid, **diff_stats(_open(a), _open(b))} for pid, a, b in pairs]
        return sorted(rows, key=lambda r: (r["rmse"], r["mae"]), reverse=True)
