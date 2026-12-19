"""Update built-in plugin loader to register viewers and verifiers plus third-party entry points."""

from diffeval.registry.entrypoints import load_entrypoints


def load() -> None:
    import diffeval.backends
    import diffeval.metrics
    import diffeval.tasks
    import diffeval.verifiers
    import diffeval.viewers
    load_entrypoints()
