"""Build initial multi-model session state dict."""

from datetime import datetime, timezone


def initial_session(session_id: str, suite, targets: list, options: dict) -> dict:
    stamp = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    prompts = [{"id": p.id, "prompt": p.prompt, "negative_prompt": p.negative_prompt} for p in suite.prompts]
    suite_info = {"name": suite.name, "description": suite.description, "width": options.get("width") or suite.width, "height": options.get("height") or suite.height, "prompts": prompts}
    models = [{"id": t.id, "label": t.label, "backend": t.backend, "status": "pending", "telemetry": {}, "aggregate": {}} for t in targets]
    return {"id": session_id, "kind": "multi", "created_at": stamp, "status": "running", "suite": suite_info, "seeds": list(options.get("seeds") or suite.seeds), "metrics": list(options.get("metrics") or suite.metrics), "models": models}
