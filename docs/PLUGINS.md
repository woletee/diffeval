# Writing `diffeval` Plugins

`diffeval` automatically discovers third-party packages installed in the same Python environment using standard `importlib.metadata` entry points (`group = "diffeval.plugins"`). No edits to `diffeval` core are required.

## Plugin Hooks (5 Registries)

| Registry (`diffeval.registry.tables`) | CLI inspection | Purpose |
| :--- | :--- | :--- |
| `BACKENDS` | `diffeval list backends` | Image, editing, video, or local model generators |
| `METRICS` | `diffeval list metrics` | Scalar/per-sample quality, distribution, or VLM rubric scorers |
| `TASKS` | `diffeval list tasks` | Curated prompt suites and benchmark loaders |
| `VIEWERS` | `diffeval list viewers` | Custom visual inspection & diff modes (e.g. Swipe, Blink, Heatmap) |
| `VERIFIERS` | `diffeval list verifiers` | Pass/fail assertions, checklists, retry hints, and CI quality gates |

## Registering a Plugin Package

Declare an entry point in your plugin's `pyproject.toml`:

```toml
[project.entry-points."diffeval.plugins"]
my_plugin = "diffeval_my_plugin:register_plugin"
```

When `diffeval` starts (CLI, `diffeval ui`, or `diffeval mcp`), it loads every entry point in `diffeval.plugins` and invokes it if callable (or registers module-level `@register(...)` decorators on import).

## Example 1: Visual Diff Viewer Plugin (`diffeval-visdiff`)

```python
from diffeval.registry.register import register
from diffeval.registry.tables import VIEWERS


@register(VIEWERS, "visdiff")
class VisDiffViewer:
    description = "Swipe slider, Blink toggle, and 1x-20x diff heatmap viewer."

    @staticmethod
    def render_html(left_path: str, right_path: str, gain: float = 4.0) -> str:
        ...
```

## Example 2: Checklist Verifier / Gate Plugin (`diffeval-imgverify`)

```python
from diffeval.registry.register import register
from diffeval.registry.tables import VERIFIERS


@register(VERIFIERS, "imgverify")
class ImgVerifyGate:
    description = "VLM yes/no checklist verifier with retry/stop hints for CI and MCP."

    @staticmethod
    def verify(image_path: str, checklist: list[str]) -> dict:
        return {"passed": True, "pass_rate": 1.0, "checks": [], "action": "done"}
```
