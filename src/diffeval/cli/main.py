"""Dispatch diffeval commands and return an exit code."""

from diffeval.cli.command_compare import command_compare
from diffeval.cli.command_list import command_list
from diffeval.cli.command_mcp import command_mcp
from diffeval.cli.command_run import command_run
from diffeval.cli.command_ui import command_ui
from diffeval.cli.parser import build_parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    routes = {"list": command_list, "compare": command_compare, "ui": command_ui, "mcp": command_mcp}
    return routes.get(args.command, command_run)(args)
