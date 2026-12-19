"""Aggregate MCP tool schema list."""

from diffeval.mcp.schema_compare import COMPARE_MODELS_TOOL
from diffeval.mcp.schema_eval import LIST_MODELS_TOOL, VISUAL_EVAL_TOOL
from diffeval.mcp.schema_gen import GENERATE_PICK_TOOL
from diffeval.mcp.schema_verify import VERIFY_IMAGE_TOOL

TOOLS = [LIST_MODELS_TOOL, GENERATE_PICK_TOOL, COMPARE_MODELS_TOOL, VISUAL_EVAL_TOOL, VERIFY_IMAGE_TOOL]
