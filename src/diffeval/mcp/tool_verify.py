"""MCP tool: verify_image via the registered imgverify checklist verifier."""

from pathlib import Path

from diffeval.registry.tables import VERIFIERS


def tool_verify_image(args: dict) -> dict:
    path = Path(args["image_path"])
    if not path.is_file():
        raise FileNotFoundError(f"Image not found: {path}")
    checks = [str(c).strip() for c in (args.get("checklist") or []) if str(c).strip()]
    if not checks:
        raise ValueError("Provide at least one yes/no checklist question.")
    res = VERIFIERS["imgverify"].verify(path, checks, prompt=args.get("prompt"), threshold=float(args.get("threshold", 1.0)), attempt=int(args.get("attempt", 1)), max_retries=int(args.get("max_retries", 3)))
    return {"image_path": str(path.resolve()), **res}
