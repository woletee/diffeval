"""CLI entry for diffeval mcp."""

from diffeval.mcp.stdio import serve_stdio


def command_mcp(_args=None) -> int:
    return serve_stdio()
