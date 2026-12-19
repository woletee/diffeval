"""argparse for run, compare, ui, mcp, and list."""

import argparse

from diffeval.cli.compare_parser import add_compare_flags
from diffeval.cli.run_parser_api import add_api_flags
from diffeval.cli.run_parser_eval import add_eval_flags
from diffeval.cli.run_parser_model import add_model_flags
from diffeval.cli.ui_parser import add_ui_flags


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="diffeval")
    commands = parser.add_subparsers(dest="command", required=True)
    run = commands.add_parser("run")
    add_model_flags(run), add_api_flags(run), add_eval_flags(run)
    add_compare_flags(commands.add_parser("compare"))
    add_ui_flags(commands.add_parser("ui"))
    commands.add_parser("mcp")
    commands.add_parser("list").add_argument("kind", choices=("tasks", "metrics", "backends", "viewers", "verifiers"))
    return parser
