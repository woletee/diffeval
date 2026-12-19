"""MCP tool schema for verify_image (imgverify yes/no checklist + retry/done/stop gate)."""

VERIFY_IMAGE_TOOL = {
    "name": "verify_image",
    "description": "Run a strict yes/no VLM checklist on any local image and return pass_rate, per-check evidence, fix_hint, and action ('done' | 'retry' | 'stop').",
    "inputSchema": {
        "type": "object",
        "properties": {
            "image_path": {"type": "string", "description": "Path to the local image file to verify."},
            "checklist": {"type": "array", "items": {"type": "string"}, "description": "Yes/no verification questions (e.g. ['Text reads OPEN 24H RAMEN cleanly', 'No extra fingers'])."},
            "prompt": {"type": "string", "description": "Optional original generation prompt for context."},
            "threshold": {"type": "number", "description": "Minimum pass_rate (0..1) required to pass (default 1.0)."},
            "attempt": {"type": "integer", "description": "Current retry attempt number (default 1)."},
            "max_retries": {"type": "integer", "description": "Max retries before returning action='stop' (default 3)."},
        },
        "required": ["image_path", "checklist"],
    },
}
