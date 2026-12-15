"""MCP tool schemas for generate_and_pick and compare_models."""

GENERATE_PICK_TOOL = {
    "name": "generate_and_pick",
    "description": "Generate an image in parallel across multiple models (e.g. openai:gpt-image-1, google:imagen-4.0-generate-001, bfl:flux-pro-1.1), auto-score via vlm_judge, return the winning image path, scores, latency, cost, and comparison card.",
    "inputSchema": {
        "type": "object",
        "required": ["prompt"],
        "properties": {
            "prompt": {"type": "string"},
            "models": {"type": "array", "items": {"type": "string"}, "description": "Model specs like openai:gpt-image-1, bfl:flux-pro-1.1, google:imagen-4.0-generate-001, dummy:a."},
            "brand_brief": {"type": "string"},
            "rubric": {"type": "array", "items": {"type": "string"}},
            "width": {"type": "integer", "default": 1024},
            "height": {"type": "integer", "default": 1024},
            "seed": {"type": "integer", "default": 0},
            "output_dir": {"type": "string"},
            "make_card": {"type": "boolean", "default": True},
        },
    },
}
