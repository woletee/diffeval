"""MCP visual_eval tool: score any local image/screenshot with VLM-as-a-Judge."""

from pathlib import Path
from PIL import Image

from diffeval.metrics.vlm_judge.metric import VLMJudge
from diffeval.types.context import EvalContext
from diffeval.types.sample import Sample
from diffeval.ui.keys_store import load_saved_keys


def tool_visual_eval(args: dict) -> dict:
    load_saved_keys()
    path = Path(args["image_path"])
    if not path.is_file():
        raise FileNotFoundError(f"Image not found: {path}")
    with Image.open(path) as im:
        img = im.convert("RGB")
    meta = {k: v for k, v in (("brand_brief", args.get("brand_brief")), ("rubric", args.get("rubric"))) if v}
    sample = Sample(path.stem, args["prompt"], 0, img.width, img.height, img, str(path), None, meta or None)
    res = VLMJudge().compute([sample], EvalContext(path.parent, None, "cpu", 0, None, None, 1))
    return {"status": res.status, "score": res.value, "error": res.error, "details": res.details}
