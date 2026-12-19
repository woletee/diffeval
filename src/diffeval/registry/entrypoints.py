"""Discover and load third-party plugins via Python entry points."""

from importlib import metadata

PLUGIN_GROUP = "diffeval.plugins"
_LOADED: set[str] = set()


def load_entrypoints(group: str = PLUGIN_GROUP) -> list[str]:
    loaded: list[str] = []
    for ep in metadata.entry_points(group=group):
        key = f"{group}:{ep.name}:{ep.value}"
        if key in _LOADED:
            continue
        obj = ep.load()
        if callable(obj):
            obj()
        _LOADED.add(key)
        loaded.append(ep.name)
    return loaded
