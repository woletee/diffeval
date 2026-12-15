"""MCP generate_and_pick tool: run models in parallel, score, and pick winner."""

from pathlib import Path

from diffeval.cli.output_dir import output_dir
from diffeval.mcp.default_models import default_models
from diffeval.mcp.pick_winner import pick_winner
from diffeval.multi.run_parallel import run_multi
from diffeval.multi.sample_path import sample_image_path
from diffeval.multi.suite_from_prompts import suite_from_payload
from diffeval.multi.write_compare import write_compare_artifacts
from diffeval.ui.keys_store import load_saved_keys


def tool_generate_and_pick(args: dict) -> dict:
    load_saved_keys()
    models = args.get("models") or default_models()
    seed, w, h = int(args.get("seed", 0)), int(args.get("width", 1024)), int(args.get("height", 1024))
    suite = suite_from_payload({"name": "mcp-pick", "prompts": [{"id": "asset", "prompt": args["prompt"]}], "seeds": [seed], "width": w, "height": h, "metrics": ["vlm_judge"], "brand_brief": args.get("brand_brief"), "rubric": args.get("rubric")})
    folder = Path(output_dir(args.get("output_dir"), "mcp-pick", "compare"))
    session = run_multi(suite, list(models), folder, {"seeds": (seed,), "metrics": ("vlm_judge",), "width": w, "height": h})
    md = write_compare_artifacts(folder, session, bool(args.get("make_card", True)))
    candidates = [{"id": m["id"], "label": m["label"], "backend": m["backend"], "status": m["status"], "error": m.get("error"), "image_path": str(p) if (p := sample_image_path(folder, m, "asset", seed)) else None, "telemetry": m.get("telemetry", {}), "aggregate": m.get("aggregate", {})} for m in session["models"]]
    return {"session_dir": str(folder), "card_path": str(folder / "card.png") if (folder / "card.png").is_file() else None, "winner": pick_winner(session, folder, "asset", seed), "candidates": candidates, "markdown": md}
