"""Return registered backends, metrics, tasks, presets, and BYO key status."""

import diffeval  # noqa: F401
from diffeval.multi.presets import MODEL_PRESETS
from diffeval.registry.names import names
from diffeval.registry.tables import BACKENDS, METRICS, TASKS, VERIFIERS, VIEWERS
from diffeval.ui.keys_store import keys_status


def _suite_info(name: str) -> dict:
    s = TASKS[name].load()
    return {"name": s.name, "description": s.description, "seeds": list(s.seeds), "width": s.width, "height": s.height, "metrics": list(s.metrics), "prompts": [{"id": p.id, "prompt": p.prompt, "negative_prompt": p.negative_prompt} for p in s.prompts]}


def get_meta() -> dict:
    return {
        "version": diffeval.__version__,
        "backends": [{"name": n, "description": getattr(BACKENDS[n], "description", "")} for n in names(BACKENDS)],
        "metrics": [{"name": n, "description": getattr(METRICS[n], "description", ""), "higher_is_better": getattr(METRICS[n], "higher_is_better", None)} for n in names(METRICS)],
        "viewers": [{"name": n, "description": getattr(VIEWERS[n], "description", "")} for n in names(VIEWERS)],
        "verifiers": [{"name": n, "description": getattr(VERIFIERS[n], "description", "")} for n in names(VERIFIERS)],
        "suites": [_suite_info(n) for n in names(TASKS)],
        "presets": MODEL_PRESETS,
        "keys": keys_status(),
    }
