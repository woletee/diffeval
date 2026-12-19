"""Third-party entry-point plugins register into VIEWERS and VERIFIERS and show up in CLI/meta."""

from types import SimpleNamespace

from diffeval.cli.main import main
from diffeval.registry.entrypoints import _LOADED, load_entrypoints
from diffeval.registry.tables import VERIFIERS, VIEWERS
from diffeval.ui.meta_api import get_meta


def test_entrypoint_discovery(monkeypatch, capsys):
    def _reg():
        VIEWERS["demo_diff"] = type("V", (), {"description": "Swipe diff"})
        VERIFIERS["demo_gate"] = type("G", (), {"description": "Checklist gate"})
    ep = SimpleNamespace(name="demo_pkg", value="demo_pkg:register", load=lambda: _reg)
    monkeypatch.setattr("diffeval.registry.entrypoints.metadata.entry_points", lambda group: [ep])
    try:
        assert load_entrypoints("diffeval.test") == ["demo_pkg"] and load_entrypoints("diffeval.test") == []
        assert main(["list", "viewers"]) == 0 and "demo_diff" in capsys.readouterr().out
        assert main(["list", "verifiers"]) == 0 and "demo_gate" in capsys.readouterr().out
        meta = get_meta()
        assert any(v["name"] == "demo_diff" for v in meta["viewers"]) and any(v["name"] == "demo_gate" for v in meta["verifiers"])
    finally:
        VIEWERS.pop("demo_diff", None), VERIFIERS.pop("demo_gate", None), _LOADED.discard("diffeval.test:demo_pkg:demo_pkg:register")
