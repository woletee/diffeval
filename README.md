<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://diffeval.vercel.app/assets/logo-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://diffeval.vercel.app/assets/logo-light.svg">
  <img alt="diffeval" src="https://diffeval.vercel.app/assets/logo-light.svg" width="210">
</picture>

<h3>The open-source visual eval workbench for Image, Editing &amp; Video AI.</h3>

<p>
  Run prompts across GPT Image, Gemini, FLUX, Veo, Kling &amp; local models in parallel.<br>
  Score honestly, vote blind, and give your coding agent eyes via MCP.
</p>

<p>
  <a href="https://diffeval-studio.vercel.app"><strong>Web Studio</strong></a>
  &nbsp;·&nbsp;
  <a href="#mcp-for-coding-agents">MCP Server</a>
  &nbsp;·&nbsp;
  <a href="#quickstart">Quickstart</a>
  &nbsp;·&nbsp;
  <a href="https://huggingface.co/spaces/Liyew/diffeval-leaderboard">Leaderboard</a>
  &nbsp;·&nbsp;
  <a href="docs/PLUGINS.md">Plugins</a>
  &nbsp;·&nbsp;
  <a href="docs/BENCHMARKS.md">Benchmarks</a>
</p>

<a href="https://diffeval-studio.vercel.app">
  <img src="docs/assets/studio-workbench.png" alt="diffeval visual evaluation workbench" width="100%">
</a>

</div>

---

- **Parallel multi-model workbench** — Fire one prompt or YAML suite across OpenAI, Google, BFL, Ideogram, Recraft, fal.ai, Replicate, ComfyUI, and local Diffusers with live SSE streaming, latency, and cost tracking.
- **Image, Editing & Synced Video** — Side-by-side text-to-image, source-to-edit comparison, and frame-synced multi-model video playback (`Fast` / `Med` / `HQ` speed tiers).
- **Visual Diff & Checklist Gates (`visdiff` + `imgverify`)** — Inspect Swipe sliders, Blink toggles, 1×–20× pixel heatmaps, Worst-First divergence, VLM yes/no checklists, and `--fail-below` CI regression gates.
- **Blind A/B Arena & Shareable Cards** — Vote blindly with local Elo ratings, share zero-key permalink sessions, and export PNG/Markdown scorecards.
- **MCP Server + Agent Skill** — Plug `diffeval mcp` into Claude Code, Cursor, Codex, or Antigravity so agents generate across models, run VLM QA, and pick the best asset automatically.
- **Honest research core** — Minimal core dependencies (`pyyaml`, `pillow`, `numpy`), bit-exact `cmmd` and `geneval2` parity, and explicit `skipped` reporting instead of silent failures.
- **BYO keys, zero markup** — Keys stay strictly in your browser `localStorage` or local `~/.diffeval/keys.json`.

## Quickstart

**Browser (zero install):** open **[diffeval-studio.vercel.app](https://diffeval-studio.vercel.app)** — test instantly or add your own API keys (live model auto-discovery included).

**Local studio (1 command):**

```bash
# Instant zero-API-key showcase (pre-loaded 3x3 grid, VLM scores & Blind Arena)
uvx diffeval ui --demo

# Launch local studio with your own API keys, ComfyUI, or Diffusers
uvx diffeval ui
```

**Parallel CLI compare + PNG card:**

```bash
pip install diffeval

# Compare GPT Image 2.6, Nano Banana 3, FLUX.2 Pro & Ideogram on typography
diffeval compare --suite typography \
  --models openai:gpt-image-2.6-flare,google:gemini-nano-banana-3,bfl:flux-2-pro,ideogram:V_3 \
  --metrics vlm_judge --card

# Offline CPU smoke test (no API keys or weights required)
diffeval compare --suite core --models dummy:a,dummy:b --card
```

## MCP for Coding Agents

Give Claude Code, Cursor, Codex, and Antigravity multi-model asset generation and visual QA (zero extra dependencies, pure stdio JSON-RPC).

```bash
# Claude Code
claude mcp add diffeval -- uvx diffeval mcp
```

```json
{
  "mcpServers": {
    "diffeval": {
      "command": "uvx",
      "args": ["diffeval", "mcp"]
    }
  }
}
```

| Tool | Purpose |
| :--- | :--- |
| `generate_and_pick` | Run a prompt across 2–4+ models in parallel, score with `vlm_judge`, return the winning `image_path` + `card.png`. |
| `visual_eval` | Grade any local image, icon, or UI screenshot against a prompt or design brief. |
| `verify_image` | Run a strict yes/no VLM checklist (`imgverify`) returning `pass_rate`, evidence, `fix_hint`, and `done`/`retry`/`stop`. |
| `compare_models` | Benchmark a bundled prompt pack or custom prompts across models in parallel. |
| `list_models` | List backends, presets, estimated $/img, configured BYO keys, metrics, and suites. |

Drop-in Agent Skill: [`skills/diffeval/SKILL.md`](skills/diffeval/SKILL.md) · Full MCP docs: [`docs/MCP.md`](docs/MCP.md).

## Backends

| Backend | Models / Runtime | Key / Env |
| :--- | :--- | :--- |
| `openai` | `gpt-image-2.6-flare`, `gpt-image-2.6-sunburst`, `gpt-image-2.5-*`, `gpt-image-2` | `OPENAI_API_KEY` |
| `google` | `gemini-nano-banana-3`, `gemini-3.1-flash-image`, `gemini-3-pro-image`, `veo-3.1-generate-001` | `GEMINI_API_KEY` |
| `bfl` | `flux-2-pro`, `flux-2-max`, `flux-2-klein-4b`, `flux-2-klein-9b`, `flux-kontext-pro` | `BFL_API_KEY` |
| `ideogram` | `V_3` (Turbo / Default / Quality) | `IDEOGRAM_API_KEY` |
| `recraft` | `recraftv3`, `recraftv2` | `RECRAFT_API_KEY` |
| `fal` | `fal-ai/flux/schnell`, `fal-ai/flux-pro/v1.1`, `kling-video`, `wan`, `ltx-video`, `qwen-image-edit` | `FAL_KEY` |
| `replicate` | `black-forest-labs/flux-1.1-pro`, `flux-kontext-pro`, `lightricks/ltx-video` | `REPLICATE_API_TOKEN` |
| `comfyui` | Local ComfyUI workflow server (`--workflow` JSON + LoRAs) | `COMFYUI_URL` |
| `diffusers` / `img2img` | Local Hugging Face Diffusers pipelines & LoRAs | Local GPU/CPU |
| `folder` / `dummy` | Pre-generated folders and deterministic CPU smoke test | Local |

## Metrics & Prompt Packs

**Metrics:** `vlm_judge` (↑ rubric via OpenAI/Gemini/Anthropic), `geneval2` (↑ Soft-TIFA / Qwen3-VL-8B), `cmmd` (↓), `clip_score` (↑), `fid` (↓), `kid` (↓), `clip_i` (↑), `ssim` (↑), `psnr` (↑). Install optional extras with `pip install -e ".[diffusers,metrics,geneval2,benchmarks]"`.

**Bundled suites:** `typography`, `ecommerce`, `ui_design`, `brand_logos`, `photorealism`, `video_physics`, `core` — or pass any custom YAML suite:

```yaml
name: brand-launch
seeds: [0, 1]
metrics: [vlm_judge, clip_score]
prompts:
  - {id: hero, prompt: Matte obsidian running shoe on wet basalt stone, rim light}
  - {id: poster, prompt: Minimalist Swiss poster reading 'LAUNCH 2026' on warm paper}
```

## Verified Research Parity

`cmmd` matches [cmmd-pytorch](https://github.com/sayakpaul/cmmd-pytorch) (`7.696`) bit-for-bit. `geneval2` matches the official [GenEval 2](https://github.com/facebookresearch/GenEval2) evaluator (`0.00e+00` max diff across 367 questions; Soft-TIFA GM `20.4300` vs `20.4300` on NVIDIA L40S). Live leaderboard: **[Hugging Face Space](https://huggingface.co/spaces/Liyew/diffeval-leaderboard)**.

### GenEval 2 (800 prompts, seed 0)

| Model | Steps | Size | `geneval2` (GM ↑) | AM | Object | Attribute | Count | Position | Verb |
| --- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **FLUX.3 Klein (6B)** | 16 | 512 | **67.74** | **89.92** | **97.33** | **94.05** | **82.08** | **81.17** | **54.40** |
| **Z-Image-Turbo** | 9 | 512 | 36.37 | 78.15 | 97.01 | 74.69 | 66.92 | 62.86 | 21.49 |
| **FLUX.2 Klein (4B)** | 4 | 512 | 25.52 | 73.32 | 91.13 | 80.11 | 52.05 | 68.66 | 27.18 |
| **Lumina-Image-2.0 (2B)** | 30 | 1024 | 19.26 | 63.63 | 82.42 | 73.27 | 42.37 | 45.29 | 17.73 |
| **SANA 1.5 (1.6B)** | 20 | 1024 | 17.65 | 62.80 | 87.23 | 60.39 | 42.03 | 42.22 | 18.73 |
| **SANA-Sprint (1.6B)** | 2 | 1024 | 16.32 | 60.08 | 85.33 | 55.46 | 38.99 | 41.37 | 11.02 |
| **Shuttle 3.1 Aesthetic** | 4 | 512 | 15.91 | 61.09 | 83.39 | 56.75 | 45.25 | 35.77 | 7.29 |
| Qwen-Image-2.1-Turbo | 8 | 512 | 12.26 | 58.17 | 75.56 | 54.22 | 48.00 | 39.65 | 18.13 |
| SDXL-Turbo | 1 | 512 | 10.47 | 50.79 | 77.53 | 51.03 | 26.43 | 27.38 | 4.66 |
| SDXL-Base 1.0 | 30 | 1024 | 9.21 | 50.13 | 77.63 | 47.03 | 27.18 | 23.60 | 4.16 |
| PixArt-α (XL-2-1024-MS) | 20 | 1024 | 5.96 | 45.23 | 69.61 | 45.30 | 23.22 | 19.75 | 1.16 |
| SD 1.5 | 50 | 512 | 5.17 | 38.13 | 58.47 | 35.66 | 20.66 | 14.87 | 2.97 |

### MagicBrush-100 Image-to-Image (seed 0, 512×512, NVIDIA L40S)

| Model | Steps | `clip_i` (↑) | `ssim` (↑) | `psnr` dB (↑) | `clip_score` (↑) |
| --- | :---: | :---: | :---: | :---: | :---: |
| **FLUX.3 Klein (6B)** | 16 | **0.9333** | **0.7615** | 19.37 | 0.6270 |
| **Qwen-Image-2.1-Turbo (7B)** | 8 | 0.9312 | 0.7516 | **19.55** | 0.6131 |
| InstructPix2Pix | 20 | 0.8628 | 0.6277 | 17.00 | 0.6292 |
| SD 1.5 (img2img) | 30 | 0.8000 | 0.4534 | 16.09 | 0.6367 |
| SDXL-Turbo (img2img) | 2 | 0.7528 | 0.4607 | 15.28 | **0.6594** |
| SDXL-Base 1.0 (img2img) | 30 | 0.6691 | 0.4473 | 15.47 | 0.5828 |

### COCO-30k Captions (seed 2024, NVIDIA L40S, fp16)

| Model | Steps | Size | Captions | `clip_score` (↑) | `cmmd` (↓) | Published CMMD (30k) |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| SD 1.5 | 50 | 512 | 1,000 | 0.774 | 0.615 | 0.582 |
| SSD-1B | 30 | 1024 | 1,000 | 0.796 | 0.648 | 0.669 |
| SDXL-Turbo | 1 | 512 | 30,000 | 0.792 | 0.715 | 0.548 |
| SDXL-Base 1.0 | 30 | 1024 | 1,000 | 0.791 | 0.735 | 0.696 |
| PixArt-α (XL-2-1024-MS) | 20 | 1024 | 1,000 | 0.772 | 1.086 | 1.140 |

## Contributing

```bash
pip install -e ".[dev]" && pytest
```

Every `.py` file in `src/` and `tests/` is capped at 20 lines of code (`tests/linecap/test_cap.py`). Architecture: [`docs/DESIGN.md`](docs/DESIGN.md) · Benchmarks: [`docs/BENCHMARKS.md`](docs/BENCHMARKS.md).

## License

Apache-2.0
