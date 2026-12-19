"""Build one showcase model entry and render its preview tiles for --demo mode."""

from pathlib import Path

from diffeval.ui.demo_art import render_demo_tile
from diffeval.ui.demo_data import DEMO_PROMPTS


def build_demo_model(sdir: Path, mi: int, spec: tuple) -> dict:
    mid, label, backend, lat, cost, score, crit = spec
    samples, per_sample = [], []
    for pi, pr in enumerate(DEMO_PROMPTS):
        rel = f"images/seed_0/{pr['id']}.png"
        render_demo_tile(sdir / "models" / mid / rel, pi, mi, f"{label} / {pr['id']}")
        samples.append({"prompt_id": pr["id"], "seed": 0, "path": rel, "latency_s": round(lat + pi * 0.2, 2), "cost_usd": cost})
        per_sample.append({"prompt_id": pr["id"], "score": score, "criteria": crit, "rationale": f"Demo preview for {label} on {pr['id']}."})
    agg = {"vlm_judge": {"status": "ok", "mean": score, "std": 0.02, "higher_is_better": True}}
    tel = {"num_images": len(samples), "mean_latency_s": lat, "p95_latency_s": round(lat + 0.4, 2), "cost_per_image_usd": cost, "total_cost_usd": round(cost * len(samples), 4)}
    return {"id": mid, "label": label, "backend": backend, "status": "done", "telemetry": tel, "aggregate": agg, "results": {"per_seed": [{"seed": 0, "samples": samples, "metrics": [{"name": "vlm_judge", "status": "ok", "value": score, "details": {"by_criterion": crit, "per_sample": per_sample}}]}]}}
