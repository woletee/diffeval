"""Format the telemetry/score subtitle badge for one model tile."""


def tile_badge(model: dict, elo_map: dict) -> str:
    tel, agg = model.get("telemetry") or {}, model.get("aggregate") or {}
    parts = []
    for key in ("vlm_judge", "clip_score", "geneval2", "ocr_accuracy"):
        row = agg.get(key)
        if row and row.get("status") == "ok" and row.get("mean") is not None:
            parts.append(f"{key[:4]}:{row['mean']:.2f}")
            break
    if tel.get("mean_latency_s") is not None:
        parts.append(f"{tel['mean_latency_s']:.1f}s")
    if tel.get("cost_per_image_usd") is not None:
        parts.append(f"${tel['cost_per_image_usd']:.3f}")
    if model["id"] in elo_map and elo_map[model["id"]]["matches"]:
        parts.append(f"Elo {int(elo_map[model['id']]['elo'])}")
    return " · ".join(parts) or model.get("backend", "")
