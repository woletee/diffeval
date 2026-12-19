"""Import built-in plugins and discover third-party entry-point plugins."""

from diffeval.registry.entrypoints import load_entrypoints


def load() -> None:
    import diffeval.backends
    import diffeval.metrics
    import diffeval.tasks
    load_entrypoints()
