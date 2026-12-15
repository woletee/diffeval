<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://diffeval.vercel.app/assets/logo-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://diffeval.vercel.app/assets/logo-light.svg">
  <img alt="diffeval" src="https://diffeval.vercel.app/assets/logo-light.svg" width="220">
</picture>

# diffeval — Visual Eval Studio, Blind Arena & MCP Server for Image, Editing & Video AI

**Run one prompt suite across GPT Image, Imagen 4, FLUX, Kontext, Veo, Kling, Wan, LTX, Ideogram, Recraft, fal.ai, Replicate, ComfyUI & local Diffusers in parallel — score honestly, play videos in frame sync, vote blindly, share Arena links, and plug directly into your coding agent.**

*Zero markup. BYO API keys. Light core (`pyyaml`, `pillow`, `numpy`).*

[![Try Studio Live](https://img.shields.io/badge/Try%20Live-diffeval--studio.vercel.app-6366f1?style=flat&colorA=090b10&colorB=6366f1)](https://diffeval-studio.vercel.app)
[![MCP Server](https://img.shields.io/badge/MCP-diffeval%20mcp-22c55e?style=flat&colorA=090b10&colorB=16a34a)](docs/MCP.md)
[![Leaderboard](https://img.shields.io/badge/🤗%20Leaderboard-GenEval%202%20%26%20I2I-000000?style=flat&colorA=090b10&colorB=334155)](https://huggingface.co/spaces/Liyew/diffeval-leaderboard)
[![CI](https://img.shields.io/github/actions/workflow/status/woletee/diffeval/ci.yml?style=flat&label=CI&colorA=090b10&colorB=334155)](https://github.com/woletee/diffeval/actions/workflows/ci.yml)
[![Python](https://img.shields.io/badge/python-3.10%2B-334155?style=flat&colorA=090b10&colorB=334155)](https://github.com/woletee/diffeval/blob/main/pyproject.toml)
[![License](https://img.shields.io/badge/license-Apache--2.0-334155?style=flat&colorA=090b10&colorB=334155)](https://github.com/woletee/diffeval/blob/main/LICENSE)

<p>
  <a href="https://diffeval-studio.vercel.app"><strong>Launch Web Studio</strong></a>
  ·
  <a href="#mcp-server-for-coding-agents">MCP &amp; Agent Skill</a>
  ·
  <a href="#quickstart">Quickstart</a>
  ·
  <a href="#prompt-packs">Prompt Packs</a>
  ·
  <a href="#backends-byo-api-keys-zero-markup">Backends</a>
  ·
  <a href="#verified-research-parity">Research Benchmarks</a>
</p>

<a href="https://diffeval-studio.vercel.app">
  <img src="docs/assets/studio-hero.svg" alt="diffeval studio parallel visual comparison, VLM Judge scores, Blind Arena, and MCP server" width="100%">
</a>

</div>

---

## Why diffeval?

Every time OpenAI, Google, Black Forest Labs, or Ideogram drops a new image model — or your coding agent needs a hero image, icon, or poster — you shouldn't guess blindly from one generation or pay API markups.

- **Local & Web Control Panel (`diffeval ui` / [diffeval-studio.vercel.app](https://diffeval-studio.vercel.app)):** Fire one prompt suite or brand brief across 6 cloud models + local ComfyUI/Diffusers LoRAs simultaneously, watch images stream in with latency & cost/image, vote in a **Blind A/B Arena (Elo)**, and download a shareable **PNG comparison card**.
- **Coding-Agent MCP Server (`diffeval mcp`) + [Agent Skill](skills/diffeval/SKILL.md):** Give **Claude Code, Cursor, Codex, and Antigravity** `generate_and_pick`, `compare_models`, and `visual_eval` so agents generate across multiple models, QA text/style with a VLM judge, and pick the verified winner.
- **Honest, Traceable Research Core:** Bit-exact `cmmd` and `geneval2` parity, reproducible `results.json` with telemetry (`mean_latency_s`, `p95_latency_s`, `cost_per_image_usd`), and metrics that honestly report `skipped` with exact reasons instead of failing silently.

---

## Quickstart

### 1. Try in Browser (Zero Install)
Open **[diffeval-studio.vercel.app](https://diffeval-studio.vercel.app)** — test the Zero-Key Demo instantly, or add your own API keys (stored only in your browser `localStorage`, zero markup).

### 2. Run Locally (1 Command)
```bash
# Zero-install launch with uvx
uvx --from git+https://github.com/woletee/diffeval.git diffeval ui

# Or install locally
pip install git+https://github.com/woletee/diffeval.git
diffeval ui
```

### 3. Parallel CLI Compare + Shareable PNG Card
```bash
# Compare GPT Image, Imagen 4, FLUX 1.1 Pro & Ideogram on the Typography pack
diffeval compare --suite typography \
  --models openai:gpt-image-1,google:imagen-4.0-generate-001,bfl:flux-pro-1.1,ideogram:V_3 \
  --metrics vlm_judge --card

# CPU smoke test (no downloads, no API keys)
diffeval compare --suite core --models dummy:a,dummy:b --card
```

---

## MCP Server for Coding Agents

Give **Claude Code, Cursor, Codex, and Antigravity** multi-model visual generation and automated visual QA via `diffeval mcp` (zero extra dependencies, pure stdio JSON-RPC).

### Claude Code
```bash
claude mcp add diffeval -- uvx --from git+https://github.com/woletee/diffeval.git diffeval mcp
```

### Cursor / Antigravity / Codex (`mcp.json`)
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

| MCP Tool | What Your Agent Can Do |
| :--- | :--- |
| `generate_and_pick` | Fires one prompt across 2–4+ models in parallel, scores every output with `vlm_judge` (adherence, text rendering, style/brand brief), returns the winning `image_path` + side-by-side `card.png`. |
| `visual_eval` | Audits any local image, icon, or UI screenshot against a prompt or design spec and returns normalized rubric scores + rationale. |
| `compare_models` | Benchmarks a bundled prompt pack (`typography`, `ecommerce`, `ui_design`, `brand_logos`, `photorealism`) or custom prompts across models in parallel. |
| `list_models` | Discovers available backends, curated presets with estimated $/img, configured BYO keys, metrics, and suites. |

Includes a drop-in Agent Skill at **[`skills/diffeval/SKILL.md`](skills/diffeval/SKILL.md)** and full setup docs in **[`docs/MCP.md`](docs/MCP.md)**.

---

## Prompt Packs

Shipped out of the box (PRs for new real-world packs welcome!):

| Suite | Focus | Try It |
| :--- | :--- | :--- |
| `typography` | Spelling, kerning, neon signs, posters, packaging text | `diffeval compare --suite typography --models ... --card` |
| `ecommerce` | Commercial studio product photography & materials | `diffeval compare --suite ecommerce --models ... --card` |
| `ui_design` | Dark-mode SaaS hero visuals, app icons, isometric diagrams | `diffeval compare --suite ui_design --models ... --card` |
| `brand_logos` | Minimalist vector monograms, emblems, wordmarks | `diffeval compare --suite brand_logos --models ... --card` |
| `photorealism` | Hands, natural skin texture, reflections, documentary light | `diffeval compare --suite photorealism --models ... --card` |
| `video_physics` | Fluid physics, camera tracking, temporal consistency | Try in **Synced Video** mode on [diffeval-studio.vercel.app](https://diffeval-studio.vercel.app) |
| `core` | Four synthetic prompts for instant CPU smoke tests | `diffeval run --backend dummy --suite core` |

Custom YAML suites work anywhere:
```yaml
name: brand-launch
seeds: [0, 1]
metrics: [vlm_judge, clip_score]
prompts:
  - {id: hero, prompt: Matte obsidian running shoe on wet basalt, cyan rim light}
  - {id: poster, prompt: Minimalist Swiss poster reading 'LAUNCH 2026' on warm paper}
```

---

## Backends (BYO API Keys, Zero Markup)

| Backend | Models / Runtime | Env Var(s) |
| :--- | :--- | :--- |
| `openai` | GPT Image (`gpt-image-1`, `gpt-image-1.5`), DALL-E 3 | `OPENAI_API_KEY` |
| `google` | Imagen 4 / 3 (`:predict`), Gemini Image (`:generateContent`) | `GEMINI_API_KEY` / `GOOGLE_API_KEY` |
| `bfl` | Black Forest Labs FLUX (`flux-pro-1.1`, `flux-pro-1.1-ultra`, `flux-kontext-pro`) | `BFL_API_KEY` |
| `ideogram` | Ideogram `V_3`, `V_2`, `V_2_TURBO` | `IDEOGRAM_API_KEY` |
| `recraft` | Recraft `recraftv3`, `recraftv2` | `RECRAFT_API_KEY` |
| `fal` | fal.ai hosted endpoints (`fal-ai/flux-pro/v1.1`, etc.) | `FAL_KEY` |
| `replicate` | Replicate models & version hashes (`black-forest-labs/flux-1.1-pro`) | `REPLICATE_API_TOKEN` |
| `comfyui` | Local ComfyUI workflow server (`--workflow` JSON or built-in txt2img + LoRA) | `COMFYUI_URL` (`http://127.0.0.1:8188`) |
| `diffusers` / `img2img` | Local Hugging Face Diffusers text-to-image & image-to-image pipelines | Local GPU/CPU |
| `folder` / `dummy` | Pre-generated image folders and deterministic CPU smoke test | Local |

Every run tracks per-image **latency** and **estimated USD cost** (`--cost-per-image` override supported) inside `results.json` under `telemetry`.

---

## Metrics

| Metric | Better | What it is |
| :--- | :---: | :--- |
| `vlm_judge` | ↑ | Configurable VLM-as-a-Judge rubric (`prompt_adherence`, `text_rendering`, `style_brand` + custom criteria/brand brief via OpenAI, Gemini, Anthropic, or OpenAI-compatible Vision API) |
| `clip_score` | ↑ | CLIP ViT-B/32 prompt–image similarity (Hessel et al. 2021) |
| `cmmd` | ↓ | CLIP-embedding MMD (Jayasumana et al. 2024); bit-exact parity with `cmmd-pytorch` |
| `fid` | ↓ | clean-fid, Inception-v3 |
| `kid` | ↓ | clean-fid, polynomial kernel |
| `geneval2` | ↑ | [GenEval 2](https://github.com/facebookresearch/GenEval2) Soft-TIFA with Qwen3-VL-8B (`0.00e+00` max diff vs official) |
| `clip_i` | ↑ | CLIP ViT-B/32 paired image-to-image cosine similarity |
| `ssim` | ↑ | Wang et al. (2004) paired Structural Similarity Index |
| `psnr` | ↑ | Paired Peak Signal-to-Noise Ratio (dB) |
| `geneval` | ↑ | GenEval v1 placeholder (`skipped` with tag schema) |

### Optional Extras

| Extra | Installs |
| :--- | :--- |
| `diffusers` | local `diffusers` and `img2img` backends |
| `metrics` | `clip_score`, `cmmd`, `fid`, `kid`, `clip_i` |
| `geneval2` | `geneval2` Qwen3-VL-8B judge (~24 GB GPU) |
| `benchmarks` | COCO-30k and GenEval 2 download tools |
| `dev` | `pytest` |

---

## Verified Research Parity

`cmmd` reproduces [cmmd-pytorch](https://github.com/sayakpaul/cmmd-pytorch) (`7.696`) exactly. `geneval2` matches the official [GenEval 2](https://github.com/facebookresearch/GenEval2) `evaluation.py` (`0.00e+00` max difference across 367 questions on 100 prompts; Soft-TIFA GM `20.4300` vs `20.4300` on NVIDIA L40S). Live leaderboard: **[Hugging Face Space](https://huggingface.co/spaces/Liyew/diffeval-leaderboard)**.

### GenEval 2 (all 800 prompts, seed 0)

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

### Image-to-Image: MagicBrush-100 (seed 0, 512×512, NVIDIA L40S)

| Model | Steps | `clip_i` (↑) | `ssim` (↑) | `psnr` dB (↑) | `clip_score` (↑) |
| --- | :---: | :---: | :---: | :---: | :---: |
| **FLUX.3 Klein (6B)** | 16 | **0.9333** | **0.7615** | 19.37 | 0.6270 |
| **Qwen-Image-2.1-Turbo (7B)** | 8 | 0.9312 | 0.7516 | **19.55** | 0.6131 |
| InstructPix2Pix | 20 | 0.8628 | 0.6277 | 17.00 | 0.6292 |
| SD 1.5 (img2img) | 30 | 0.8000 | 0.4534 | 16.09 | 0.6367 |
| SDXL-Turbo (img2img) | 2 | 0.7528 | 0.4607 | 15.28 | **0.6594** |
| SDXL-Base 1.0 (img2img) | 30 | 0.6691 | 0.4473 | 15.47 | 0.5828 |

### COCO-30k captions (seed 2024, NVIDIA L40S, fp16)

| Model | Steps | Size | Captions | `clip_score` (↑) | `cmmd` (↓) | Published CMMD (30k) |
| --- | :---: | :---: | :---: | :---: | :---: | :---: |
| SD 1.5 | 50 | 512 | 1,000 | 0.774 | 0.615 | 0.582 |
| SSD-1B | 30 | 1024 | 1,000 | 0.796 | 0.648 | 0.669 |
| SDXL-Turbo | 1 | 512 | 30,000 | 0.792 | 0.715 | 0.548 |
| SDXL-Base 1.0 | 30 | 1024 | 1,000 | 0.791 | 0.735 | 0.696 |
| PixArt-α (XL-2-1024-MS) | 20 | 1024 | 1,000 | 0.772 | 1.086 | 1.140 |

Reproduction commands: [docs/BENCHMARKS.md](docs/BENCHMARKS.md) · Architecture: [docs/DESIGN.md](docs/DESIGN.md).

---

## Contributing

```bash
pip install -e ".[dev]" && pytest
```

Every `.py` file in `src/` and `tests/` is capped at 20 lines of code (verified by `tests/linecap/test_cap.py`).

## License

Apache-2.0
