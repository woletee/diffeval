# diffeval MCP Server (`diffeval mcp`)

Give **Claude Code, Cursor, Codex, and Antigravity** eyes and multi-model visual generation — using your own API keys with zero markup.

`diffeval mcp` runs a lightweight, zero-extra-dependency stdio MCP server exposing four tools:

| Tool | What It Does |
| :--- | :--- |
| `list_models` | Lists registered cloud/local backends, curated model presets with estimated $/image, live configured BYO API key status, metrics, and bundled prompt packs. |
| `generate_and_pick` | Fires one prompt across 2–4+ models in parallel, auto-scores every candidate via `vlm_judge` (`prompt_adherence`, `text_rendering`, `style_brand` + custom brand brief), picks the winner, and exports a side-by-side `card.png`. |
| `compare_models` | Runs a bundled prompt pack (`typography`, `ecommerce`, `ui_design`, `brand_logos`, `photorealism`, `core`) or custom prompts across multiple models in parallel and returns a Markdown scorecard + PNG card. |
| `visual_eval` | Evaluates any local image, icon, or UI screenshot against a prompt or design spec via `vlm_judge` and returns normalized rubric scores + rationale. |

## Quick Setup

### Claude Code
```bash
claude mcp add diffeval -- uvx --from git+https://github.com/woletee/diffeval.git diffeval mcp
```

### Cursor (`.cursor/mcp.json`) / Antigravity / Codex
```json
{
  "mcpServers": {
    "diffeval": {
      "command": "uvx",
      "args": ["--from", "git+https://github.com/woletee/diffeval.git", "diffeval", "mcp"],
      "env": {
        "OPENAI_API_KEY": "sk-...",
        "GEMINI_API_KEY": "...",
        "BFL_API_KEY": "..."
      }
    }
  }
}
```

If you already installed `diffeval` locally (`pip install -e .`), you can set `"command": "diffeval"` and `"args": ["mcp"]` (or `"command": "diffeval-mcp"`).

## Drop-In Agent Skill

This repository includes a ready-to-use Agent Skill at [`skills/diffeval/SKILL.md`](../skills/diffeval/SKILL.md) that teaches coding agents when and how to call `generate_and_pick`, `visual_eval`, and `compare_models`.

## BYO API Keys (Zero Markup)

`diffeval mcp` reads standard environment variables (and `~/.diffeval/keys.json` if configured via `diffeval ui`):

- `OPENAI_API_KEY` — OpenAI GPT Image & default VLM Judge (`gpt-4o-mini`)
- `GEMINI_API_KEY` / `GOOGLE_API_KEY` — Google Imagen 4 / Gemini Image & Gemini VLM Judge
- `BFL_API_KEY` — Black Forest Labs FLUX
- `IDEOGRAM_API_KEY` — Ideogram v3 / v2
- `RECRAFT_API_KEY` — Recraft v3 / v2
- `FAL_KEY` — fal.ai hosted endpoints
- `REPLICATE_API_TOKEN` — Replicate hosted models
- `ANTHROPIC_API_KEY` — Claude Vision VLM Judge
- `COMFYUI_URL` — Local ComfyUI workflow server (default `http://127.0.0.1:8188`)

If no cloud keys are set, `generate_and_pick` cleanly falls back to local CPU smoke models (`dummy:a`, `dummy:b`) and `vlm_judge` honestly reports `skipped` with the exact missing key message.
