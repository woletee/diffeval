"""visdiff computes MAE/RMSE/PSNR stats, renders 1x-20x heatmaps, and ranks Worst-First."""

from PIL import Image

from diffeval.registry.tables import VIEWERS


def test_visdiff_compare_and_worst_first():
    v = VIEWERS["visdiff"]
    a = Image.new("RGB", (32, 32), (20, 20, 20))
    b = Image.new("RGB", (32, 32), (20, 20, 20))
    c = Image.new("RGB", (32, 32), (220, 40, 40))
    same = v.compare(a, b, gain=8.0)
    assert same["stats"]["mae"] == 0.0 and same["stats"]["psnr_db"] == 99.0 and same["stats"]["changed_pct"] == 0.0
    diff = v.compare(a, c, gain=8.0)
    assert diff["stats"]["mae"] > 0.2 and diff["stats"]["changed_pct"] == 100.0 and diff["heatmap"].size == (32, 32)
    ranked = v.rank_worst_first([("clean", a, b), ("regressed", a, c)])
    assert [r["id"] for r in ranked] == ["regressed", "clean"]
