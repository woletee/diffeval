"""Dispatch diffeval commands and return an exit code."""

from diffeval.cli.command_compare import command_compare
from diffeval.cli.command_list import command_list
from diffeval.cli.command_run import command_run
from diffeval.cli.command_ui import command_ui
from diffeval.cli.parser import build_parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    if args.command == "list":
        return command_list(args)
    if args.command == "compare":
        return command_compare(args)
    if args.command == "ui":
        return command_ui(args)
    return command_run(args)
