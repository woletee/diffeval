"""All big-model API and local backends register and hide secrets in describe()."""

from diffeval.cli.main import main
from diffeval.registry.tables import BACKENDS


def test_all_backends_registered(capsys):
    expected = {"openai", "google", "bfl", "ideogram", "recraft", "fal", "replicate", "comfyui", "diffusers", "img2img", "dummy", "folder"}
    assert expected <= set(BACKENDS)
    assert main(["list", "backends"]) == 0
    out = capsys.readouterr().out
    assert all(name in out for name in expected)
    desc = BACKENDS["openai"].from_config({"api_key": "sk-secret-value", "pipeline": "gpt-image-1"}).describe()
    assert desc["name"] == "openai" and desc["cost_per_image_usd"] == 0.04 and "sk-secret-value" not in str(desc)
