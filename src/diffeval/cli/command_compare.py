"""Execute diffeval compare across multiple models in parallel."""

from pathlib import Path
import sys

from diffeval.cli.output_dir import output_dir
from diffeval.multi.run_parallel import run_multi
from diffeval.multi.write_compare import write_compare_artifacts
from diffeval.tasks.resolve import resolve


def command_compare(args, stream=None) -> int:
    out = stream or sys.stdout
    try:
        suite = resolve(args.suite)
        folder = Path(output_dir(args.output, suite.name, "compare"))
        session = run_multi(suite, list(args.models), folder, {"seeds": args.seeds, "metrics": args.metrics, "width": args.width, "height": args.height})
        md = write_compare_artifacts(folder, session, bool(args.card))
    except Exception as exc:
        print(exc, file=out)
        return 2
    print(f"{md}\nsession: {folder}", file=out)
    return 0 if session.get("status") == "done" else 2
