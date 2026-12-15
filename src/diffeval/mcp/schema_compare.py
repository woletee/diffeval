"""MCP tool schema for compare_models."""

COMPARE_MODELS_TOOL = {
    "name": "compare_models",
    "description": "Run a prompt suite (bundled pack like typography, ecommerce, ui_design, brand_logos, photorealism, core, or custom prompts) across multiple models in parallel and export a scorecard + PNG card.",
    "inputSchema": {
        "type": "object",
        "required": ["models"],
        "properties": {
            "suite": {"type": "string", "description": "Bundled suite name or YAML path."},
            "prompts": {"type": "array", "items": {"type": "string"}, "description": "Ad-hoc prompt list (overrides suite)."},
            "models": {"type": "array", "items": {"type": "string"}},
            "metrics": {"type": "array", "items": {"type": "string"}, "default": ["vlm_judge"]},
            "seeds": {"type": "array", "items": {"type": "integer"}, "default": [0]},
            "width": {"type": "integer", "default": 1024},
            "height": {"type": "integer", "default": 1024},
            "brand_brief": {"type": "string"},
            "output_dir": {"type": "string"},
            "make_card": {"type": "boolean", "default": True},
        },
    },
}
