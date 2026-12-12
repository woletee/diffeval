"""Forward per-sample runner events tagged with model_id."""


def forward_events(target, on_event):
    if not on_event:
        return None
    def emit(ev: dict):
        if ev.get("type") == "sample":
            s = ev["sample"]
            on_event({"type": "sample", "model_id": target.id, "prompt_id": s.prompt_id, "seed": s.seed, "path": f"models/{target.id}/{s.path}", "latency_s": s.latency_s, "cost_usd": s.cost_usd})
        else:
            on_event({"model_id": target.id, **ev})
    return emit
