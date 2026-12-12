"""Run multiple model targets in parallel on one prompt suite."""

from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import threading

from diffeval.multi.parse_target import parse_target
from diffeval.multi.run_one import run_one_target
from diffeval.multi.session_io import save_session
from diffeval.multi.session_state import initial_session


def run_multi(suite, raw_targets: list, session_dir: Path, opts: dict | None = None, on_event=None) -> dict:
    options, targets = opts or {}, [parse_target(t, i) for i, t in enumerate(raw_targets)]
    state = initial_session(session_dir.name, suite, targets, options)
    save_session(session_dir, state)
    gpu_lock, workers = threading.Lock(), max(1, min(len(targets), int(options.get("max_parallel_models") or 8)))
    with ThreadPoolExecutor(max_workers=workers) as pool:
        state["models"] = list(pool.map(lambda t: run_one_target(t, suite, session_dir, options, gpu_lock, on_event), targets))
    state["status"] = "done" if any(m["status"] == "done" for m in state["models"]) else "error"
    save_session(session_dir, state)
    if on_event:
        on_event({"type": "session_done", "session_id": state["id"], "status": state["status"]})
    return state
