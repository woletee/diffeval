"""Execute one model target inside a multi-model session directory."""

from contextlib import nullcontext
from pathlib import Path
import time

from diffeval.multi.forward import forward_events
from diffeval.runner.options import RunOptions
from diffeval.runner.run import run_evaluation


def run_one_target(target, suite, session_dir: Path, opts: dict, gpu_lock, on_event=None) -> dict:
    if on_event:
        on_event({"type": "model_start", "model_id": target.id, "label": target.label, "backend": target.backend})
    t0 = time.perf_counter()
    try:
        run_opts = RunOptions(suite, target.backend, dict(target.config), session_dir / "models" / target.id, opts.get("seeds"), opts.get("metrics"), opts.get("width"), opts.get("height"), forward_events(target, on_event))
        with (gpu_lock if target.backend in {"diffusers", "img2img"} and gpu_lock is not None else nullcontext()):
            body = run_evaluation(run_opts)
        entry = {"id": target.id, "label": target.label, "backend": target.backend, "status": "done", "elapsed_s": round(time.perf_counter() - t0, 3), "results_path": f"models/{target.id}/results.json", "telemetry": body.get("telemetry", {}), "aggregate": body.get("aggregate", {}), "results": body}
    except Exception as exc:
        entry = {"id": target.id, "label": target.label, "backend": target.backend, "status": "error", "error": str(exc), "elapsed_s": round(time.perf_counter() - t0, 3), "telemetry": {}, "aggregate": {}}
    if on_event:
        on_event({"type": "model_done", "model_id": target.id, "status": entry["status"], "error": entry.get("error"), "telemetry": entry["telemetry"], "aggregate": entry["aggregate"]})
    return entry
