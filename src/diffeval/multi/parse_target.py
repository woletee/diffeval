"""Parse a CLI spec string or UI dict into a ModelTarget."""

from diffeval.multi.target import ModelTarget, slugify


def parse_target(item, index: int = 0) -> ModelTarget:
    if isinstance(item, ModelTarget):
        return item
    if isinstance(item, dict):
        backend = str(item.get("backend") or "dummy")
        cfg = dict(item.get("config") or {})
        if item.get("pipeline") and "pipeline" not in cfg:
            cfg["pipeline"] = item["pipeline"]
        label = str(item.get("label") or cfg.get("pipeline") or backend)
        return ModelTarget(slugify(str(item.get("id") or f"{backend}-{label}")), label, backend, cfg)
    backend, _, pipe = str(item).partition(":")
    return ModelTarget(slugify(f"{backend}-{pipe or index}"), pipe or backend, backend, {"pipeline": pipe} if pipe else {})
