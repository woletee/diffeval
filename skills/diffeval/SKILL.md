---
name: diffeval
description: Multi-model image generation, visual QA, and side-by-side comparison via the diffeval MCP server and CLI. Use when generating visual assets (hero images, icons, logos, product photography, marketing posters) across multiple models (OpenAI GPT Image, Google Imagen/Gemini, BFL FLUX, Ideogram, Recraft, fal.ai, Replicate, ComfyUI, Diffusers), picking the highest-scoring candidate with VLM-as-a-Judge, or visually auditing screenshots and generated images against a brand brief or UI spec.
---

# diffeval Visual Generation & QA Skill

Use `diffeval` so you never generate or ship visual assets blind. Instead of calling one image model and hoping text/style came out right, fire 2–4 models in parallel, score every candidate honestly with `vlm_judge`, and pick the verified winner.

## MCP Server Setup

Register `diffeval mcp` in your coding agent (uses your own API keys, zero markup):

```json
{
  "mcpServers": {
    "diffeval": {
      "command": "diffeval",
      "args": ["mcp"]
    }
  }
}
```

Or without global install via `uvx`:

```json
{
  "mcpServers": {
    "diffeval": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/woletee/diffeval.git", "diffeval", "mcp"]
    }
  }
}
```

## Core Workflows

### 1. Generate & Auto-Pick the Best Asset (`generate_and_pick`)
When building a landing page, app icon, blog hero, or marketing asset:
1. Call `list_models` first if you need to see which provider API keys are configured.
2. Call `generate_and_pick` with:
   - `prompt`: crisp, specific visual description (put exact text strings in single quotes)
   - `models`: 2–4 strong models for the task (e.g., `["openai:gpt-image-1", "google:imagen-4.0-generate-001", "bfl:flux-pro-1.1", "ideogram:V_3"]`, or omit to auto-pick from configured keys)
   - `brand_brief`: visual direction (color palette, aesthetic, typography rules)
   - `rubric`: optional criteria (defaults to `["prompt_adherence", "text_rendering", "style_brand"]`)
3. Inspect the returned `winner.image_path`, `winner.vlm_judge` score, `winner.rationale`, and side-by-side `card_path`. Copy `winner.image_path` into the target project if it meets quality bar; otherwise refine the prompt using the judge rationale.

### 2. Visual QA Any Screenshot or Image (`visual_eval`)
When verifying a rendered UI screenshot, generated graphic, or logo:
1. Call `visual_eval(image_path, prompt, brand_brief, rubric)`.
2. Check per-criterion scores (`0.0` to `1.0`) and `rationale` to catch garbled text, layout flaws, or off-brand styling before shipping.

### 3. Benchmark a Prompt Pack (`compare_models`)
To test a new model release or LoRA against existing models:
1. Call `compare_models` with a bundled pack (`typography`, `ecommerce`, `ui_design`, `brand_logos`, `photorealism`, `core`) or custom `prompts` list.
2. Share the generated `card.png` and `comparison.md` scorecard, or open `diffeval ui` for interactive Blind A/B Arena voting.

## CLI Equivalents (When MCP Is Unavailable)

```bash
# Parallel comparison + shareable PNG comparison card
diffeval compare --suite typography --models openai:gpt-image-1,bfl:flux-pro-1.1,ideogram:V_3 --metrics vlm_judge --card

# Launch local Studio Web Control Panel (Grid, Blind Arena, Card Export)
diffeval ui
```
