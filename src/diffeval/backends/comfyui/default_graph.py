"""Build or render a ComfyUI API workflow graph with optional LoRA injection."""

import json
from pathlib import Path


def _default_graph(req, config: dict) -> dict:
    steps, cfg = int(config.get("steps") or 20), float(config.get("guidance") or 7.5)
    model_ref, clip_ref = ["4", 0], ["4", 1]
    graph = {
        "4": {"class_type": "CheckpointLoaderSimple", "inputs": {"ckpt_name": config["pipeline"]}},
        "5": {"class_type": "EmptyLatentImage", "inputs": {"width": req.width, "height": req.height, "batch_size": 1}},
        "6": {"class_type": "CLIPTextEncode", "inputs": {"text": req.prompt, "clip": clip_ref}},
        "7": {"class_type": "CLIPTextEncode", "inputs": {"text": req.negative_prompt or "", "clip": clip_ref}},
        "3": {"class_type": "KSampler", "inputs": {"seed": req.seed, "steps": steps, "cfg": cfg, "sampler_name": config.get("scheduler") or "euler", "scheduler": "normal", "denoise": 1.0, "model": model_ref, "positive": ["6", 0], "negative": ["7", 0], "latent_image": ["5", 0]}},
        "8": {"class_type": "VAEDecode", "inputs": {"samples": ["3", 0], "vae": ["4", 2]}},
        "9": {"class_type": "SaveImage", "inputs": {"filename_prefix": f"diffeval_{req.prompt_id}", "images": ["8", 0]}},
    }
    if config.get("lora"):
        scale = float(config.get("lora_scale") or 1.0)
        graph["10"] = {"class_type": "LoraLoader", "inputs": {"lora_name": config["lora"], "strength_model": scale, "strength_clip": scale, "model": ["4", 0], "clip": ["4", 1]}}
        graph["3"]["inputs"]["model"], graph["6"]["inputs"]["clip"], graph["7"]["inputs"]["clip"] = ["10", 0], ["10", 1], ["10", 1]
    return graph
