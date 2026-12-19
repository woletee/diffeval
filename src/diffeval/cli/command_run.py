"""Resolve a suite, run it, check CI gates, and print output paths."""

import sys

from diffeval.cli.config import backend_config, backend_name
from diffeval.cli.output_dir import output_dir
from diffeval.cli.print_paths import print_paths
from diffeval.runner.options import RunOptions
from diffeval.runner.run import run_evaluation
from diffeval.tasks.resolve import resolve
from diffeval.verifiers.gate import check_thresholds, parse_thresholds


def command_run(args, stream=None) -> int:
    out = stream or sys.stdout
    try:
        rules, suite, name = parse_thresholds(getattr(args, "fail_below", None)), resolve(args.suite), backend_name(args)
        folder = output_dir(args.output, suite.name, name)
        body = run_evaluation(RunOptions(suite, name, backend_config(args), folder, args.seeds, args.metrics, args.width, args.height))
    except Exception as exc:
        return print(exc, file=out) or 2
    print_paths(folder, out, body)
    fails = check_thresholds(body["aggregate"], rules)
    return (print("\n".join(fails), file=out) or 2) if fails else (2 if args.strict and any(r["status"] != "ok" for r in body["aggregate"].values()) else 0)
