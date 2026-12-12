<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://diffeval.vercel.app/assets/logo-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://diffeval.vercel.app/assets/logo-light.svg">
  <img alt="diffeval" src="https://diffeval.vercel.app/assets/logo-light.svg" width="240">
</picture>

# diffeval: A Framework for Diffusion Model Evaluation

A fixed prompt and seed suite, scored the same way on every model.

**Studio: [diffeval-studio.vercel.app](https://diffeval-studio.vercel.app)** · **Website: [diffeval.vercel.app](https://diffeval.vercel.app)** · **Leaderboard: [Hugging Face Space](https://huggingface.co/spaces/Liyew/diffeval-leaderboard)**

[![Studio](https://img.shields.io/badge/Studio-diffeval--studio.vercel.app-6366f1?style=flat&colorA=000000&colorB=6366f1)](https://diffeval-studio.vercel.app)
[![Leaderboard](https://img.shields.io/badge/🤗%20Leaderboard-Liyew%2Fdiffeval--leaderboard-000000?style=flat&colorA=000000&colorB=000000)](https://huggingface.co/spaces/Liyew/diffeval-leaderboard)
[![Website](https://img.shields.io/badge/website-diffeval.vercel.app-000000?style=flat&colorA=000000&colorB=000000)](https://diffeval.vercel.app)
[![CI](https://img.shields.io/github/actions/workflow/status/woletee/diffeval/ci.yml?style=flat&label=CI&colorA=000000&colorB=000000)](https://github.com/woletee/diffeval/actions/workflows/ci.yml)
[![Python](https://img.shields.io/badge/python-3.10%2B-000000?style=flat&colorA=000000&colorB=000000)](https://github.com/woletee/diffeval/blob/main/pyproject.toml)
[![License](https://img.shields.io/badge/license-Apache--2.0-000000?style=flat&colorA=000000&colorB=000000)](https://github.com/woletee/diffeval/blob/main/LICENSE)

<p>
  <a href="https://huggingface.co/spaces/Liyew/diffeval-leaderboard">Leaderboard</a>
  ·
  <a href="https://diffeval.vercel.app">Website</a>
  ·
  <a href="#quickstart">Quickstart</a>
  ·
  <a href="#metrics">Metrics</a>
  ·
  <a href="#suites">Suites</a>
  ·
  <a href="docs/BENCHMARKS.md">Benchmarks</a>
  ·
  <a href="docs/DESIGN.md">Design</a>
</p>

</div>

diffeval is an evaluation harness for text-to-image diffusion models, in the spirit of [lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness). A suite fixes the prompts, seeds and resolution; a backend generates the images; every metric scores each seed; the runner reports mean ± std.

- **Pluggable.** Suites, metrics and backends register by name.
- **Light.** The base install is PyYAML, Pillow and NumPy. Torch and friends are optional extras.
- **Honest.** A metric that can't run is marked `skipped` with the reason, never silently dropped.
- **Traceable.** `results.json` records the suite, model settings, package versions and each metric's protocol.

## Results

`cmmd` reproduces the [cmmd-pytorch](https://github.com/sayakpaul/cmmd-pytorch) reference value (7.696) exactly. `geneval2` matches the official [GenEval 2](https://github.com/facebookresearch/GenEval2) `evaluation.py` exactly (`0.00e+00` max difference across 367 questions on 100 prompts; Soft-TIFA GM `20.4300` vs `20.4300` on NVIDIA L40S).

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

SD 1.5 matches the earlier T4 run (`0.774` / `0.615`) across GPUs. Small offsets from the published 30k table reflect the 1,000-caption subset, newer `diffusers` defaults, and SD 1.5's safety checker. Commands to reproduce: [docs/BENCHMARKS.md](docs/BENCHMARKS.md).

## Install

```bash
pip install diffeval                         # CLI only
pip install "diffeval[diffusers,metrics]"    # generate and score
```

| Extra | For |
| --- | --- |
| `diffusers` | the `diffusers` backend |
| `metrics` | `clip_score`, `cmmd`, `fid`, `kid` |
| `geneval2` | the `geneval2` metric (Qwen3-VL-8B judge, ~24 GB GPU) |
| `benchmarks` | downloading COCO-30k reference images |
| `dev` | tests |

Python 3.10+.

## Quickstart

```bash
# Launch the local Studio Web Control Panel (parallel grid, Blind A/B Arena, PNG card export)
diffeval ui

# Compare big cloud models + local models in parallel from one prompt suite
diffeval compare --suite core --models openai:gpt-image-1,google:imagen-4.0-generate-001,bfl:flux-pro-1.1 --metrics vlm_judge,clip_score --card

# CPU smoke test, no downloads or API keys
diffeval run --backend dummy --suite core

# Single big-model API run (BYO API key, zero markup)
diffeval run --backend openai --pipeline gpt-image-1 --suite core --metrics vlm_judge

# Local Diffusers or local ComfyUI workflow
diffeval run --pipeline stabilityai/sd-turbo --suite core --steps 1 --guidance 0
diffeval run --backend comfyui --pipeline sdxl.safetensors --suite core

# list suites, metrics and backends
diffeval list tasks
diffeval list metrics
diffeval list backends
```

## Backends (BYO API Keys, Zero Markup)

| Backend | Models / Runtime | Env Var(s) |
| --- | --- | --- |
| `openai` | GPT Image (`gpt-image-1`, `gpt-image-1.5`), DALL-E 3 | `OPENAI_API_KEY` |
| `google` | Imagen 4 / 3 (`:predict`), Gemini Image (`:generateContent`) | `GEMINI_API_KEY` / `GOOGLE_API_KEY` |
| `bfl` | Black Forest Labs FLUX (`flux-pro-1.1`, `flux-pro-1.1-ultra`, `flux-kontext-pro`) | `BFL_API_KEY` |
| `ideogram` | Ideogram `V_3`, `V_2`, `V_2_TURBO` | `IDEOGRAM_API_KEY` |
| `recraft` | Recraft `recraftv3`, `recraftv2` | `RECRAFT_API_KEY` |
| `fal` | fal.ai hosted endpoints (`fal-ai/flux-pro/v1.1`, etc.) | `FAL_KEY` |
| `replicate` | Replicate models & version hashes (`black-forest-labs/flux-1.1-pro`) | `REPLICATE_API_TOKEN` |
| `comfyui` | Local ComfyUI workflow server (`--workflow` JSON or built-in txt2img) | `COMFYUI_URL` (default `http://127.0.0.1:8188`) |
| `diffusers` / `img2img` | Local Hugging Face Diffusers text-to-image & image-to-image pipelines | Local GPU/CPU |
| `folder` / `dummy` | Pre-generated image folders and CPU smoke test | Local |

Every run tracks per-image **latency** and **estimated USD cost** (`--cost-per-image` override supported) inside `results.json` under `telemetry`.

Each run writes `outputs/<timestamp>-<suite>-<backend>/` with the images, `results.json`, `report.md` and `report.html`. Add `--strict` to exit 2 unless every metric is `ok`. See `diffeval run --help` for all options.

> [!NOTE]
> `core` is a smoke suite with four synthetic prompts, not a benchmark.

## Metrics

| Metric | Better | What it is |
| --- | :---: | --- |
| `vlm_judge` | ↑ | Configurable VLM-as-a-Judge rubric (`prompt_adherence`, `text_rendering`, `style_brand` + custom criteria/brand brief via OpenAI, Gemini, Anthropic, or OpenAI-compatible Vision API) |
| `clip_score` | ↑ | CLIP ViT-B/32 prompt–image similarity (Hessel et al. 2021) |
| `cmmd` | ↓ | CLIP-embedding MMD (Jayasumana et al. 2024); matches cmmd-pytorch |
| `fid` | ↓ | clean-fid, Inception-v3 |
| `kid` | ↓ | clean-fid, polynomial kernel |
| `geneval2` | ↑ | [GenEval 2](https://github.com/facebookresearch/GenEval2) Soft-TIFA with a Qwen3-VL-8B judge |
| `clip_i` | ↑ | CLIP ViT-B/32 paired image-to-image cosine similarity |
| `ssim` | ↑ | Wang et al. (2004) paired Structural Similarity Index |
| `psnr` | ↑ | Paired Peak Signal-to-Noise Ratio (dB) |
| `geneval` | ↑ | placeholder, always `skipped` |

`cmmd`, `fid` and `kid` need reference images. For GenEval 2, build the prompt suite with `diffeval-geneval2 --out DIR` (the data is CC BY-NC 4.0 and downloaded, not shipped). Exact formulas are in [docs/DESIGN.md](docs/DESIGN.md).

## Custom suites

```yaml
name: shapes
seeds: [0, 1]
metrics: [clip_score]
prompts:
  - {id: red_cube, prompt: a red cube}
  - {id: blue_sphere, prompt: a blue sphere}
```

```bash
diffeval run --pipeline stabilityai/sd-turbo --suite shapes.yaml
```

## Extending

Add a module that registers into `TASKS`, `METRICS` or `BACKENDS` and import it from the package `__init__.py`:

```python
from diffeval.metrics.ok import ok
from diffeval.registry.register import register
from diffeval.registry.tables import METRICS

@register(METRICS, "example")
class Example:
    name = "example"
    description = "What the number means."
    higher_is_better = True
    requires_references = False
    protocol = {"formula": "..."}

    def compute(self, samples, context):
        return ok(self.name, 0.0, self.higher_is_better, self.protocol)
```

Interfaces and the module tree are in [docs/DESIGN.md](docs/DESIGN.md).

## Contributing

```bash
pip install -e ".[dev]" && pytest
```

Every `.py` file in `src/` and `tests/` is capped at 20 lines of code.

## License

Apache-2.0
