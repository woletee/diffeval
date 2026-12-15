"""MCP compare_models tool: run a prompt suite across multiple models in parallel."""

from pathlib import Path

from diffeval.cli.output_dir import output_dir
from diffeval.multi.run_parallel import run_multi
from diffeval.multi.suite_from_prompts import suite_from_payload
from diffeval.multi.write_compare import write_compare_artifacts
from diffeval.ui.keys_store import load_saved_keys


def tool_compare_models(args: dict) -> dict:
    load_saved_keys()
    suite = suite_from_payload({"suite": args.get("suite"), "prompts": args.get("prompts"), "name": args.get("suite") or "mcp-compare", "seeds": args.get("seeds") or [0], "width": args.get("width") or 1024, "height": args.get("height") or 1024, "metrics": args.get("metrics") or ["vlm_judge"], "brand_brief": args.get("brand_brief")})
    folder = Path(output_dir(args.get("output_dir"), suite.name, "compare"))
    opts = {"seeds": tuple(int(s) for s in args["seeds"]) if args.get("seeds") else None, "metrics": tuple(args["metrics"]) if args.get("metrics") else None, "width": int(args["width"]) if args.get("width") else None, "height": int(args["height"]) if args.get("height") else None}
    session = run_multi(suite, list(args["models"]), folder, opts)
    md = write_compare_artifacts(folder, session, bool(args.get("make_card", True)))
    summary = [{"id": m["id"], "label": m["label"], "backend": m["backend"], "status": m["status"], "error": m.get("error"), "telemetry": m.get("telemetry", {}), "aggregate": m.get("aggregate", {})} for m in session["models"]]
    return {"session_dir": str(folder), "card_path": str(folder / "card.png") if (folder / "card.png").is_file() else None, "models": summary, "markdown": md}
