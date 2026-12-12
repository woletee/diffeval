"""Render a shareable Markdown comparison scorecard for multi-model sessions."""

from diffeval.report.number import number


def _cell(row: dict | None) -> str:
    if not row:
        return "—"
    return number(row["mean"]) if row.get("status") == "ok" else row.get("status", "—")


def comparison_markdown(session: dict, arena: dict | None = None) -> str:
    models = session.get("models") or []
    metrics = list(dict.fromkeys(k for m in models for k in (m.get("aggregate") or {})))
    elo_map = {r["model_id"]: r for r in (arena or {}).get("leaderboard", [])}
    headers = ["Model", "Backend", *metrics, "Latency (s)", "Cost / img", *(["Arena Elo"] if elo_map else [])]
    lines = [f"# diffeval Comparison: {(session.get('suite') or {}).get('name', session.get('id'))}", "", "| " + " | ".join(headers) + " |", "| " + " | ".join(["---"] * len(headers)) + " |"]
    for m in models:
        tel, agg = m.get("telemetry") or {}, m.get("aggregate") or {}
        cost = f"${tel['cost_per_image_usd']:.4f}" if tel.get("cost_per_image_usd") is not None else "—"
        lat = f"{tel['mean_latency_s']:.2f}s" if tel.get("mean_latency_s") is not None else "—"
        elo = [str(elo_map[m["id"]]["elo"]) if m["id"] in elo_map and elo_map[m["id"]]["matches"] else "—"] if elo_map else []
        vals = [m.get("label", m["id"]), m.get("backend", ""), *[_cell(agg.get(k)) for k in metrics], lat, cost, *elo]
        lines.append("| " + " | ".join(vals) + " |")
    return "\n".join(lines) + "\n"
