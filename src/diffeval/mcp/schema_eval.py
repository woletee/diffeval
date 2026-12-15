"""MCP tool schemas for list_models and visual_eval."""

LIST_MODELS_TOOL = {
    "name": "list_models",
    "description": "List available cloud/local image backends, curated model presets with estimated cost, configured BYO API key status, metrics, and bundled prompt suites.",
    "inputSchema": {"type": "object", "properties": {}, "additionalProperties": False},
}

VISUAL_EVAL_TOOL = {
    "name": "visual_eval",
    "description": "Evaluate an existing local image or UI screenshot against a prompt, design spec, or brand brief using VLM-as-a-Judge rubric scoring.",
    "inputSchema": {
        "type": "object",
        "required": ["image_path", "prompt"],
        "properties": {
            "image_path": {"type": "string", "description": "Path to a local PNG/JPG/WebP image file."},
            "prompt": {"type": "string", "description": "Expected visual description, prompt, or UI spec."},
            "brand_brief": {"type": "string", "description": "Optional style or brand guidelines."},
            "rubric": {"type": "array", "items": {"type": "string"}, "description": "Optional rubric criteria names."},
        },
    },
}
