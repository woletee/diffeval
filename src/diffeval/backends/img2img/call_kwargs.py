"""Build pipeline call kwargs for one image-to-image request."""

import inspect


def i2i_kwargs(pipe, req, image, sampling: dict) -> dict:
    import torch
    params = inspect.signature(pipe.__call__).parameters
    kwargs = {"prompt": req.prompt, "image": image, "generator": torch.Generator(device="cpu").manual_seed(req.seed)}
    if req.negative_prompt and "negative_prompt" in params:
        kwargs["negative_prompt"] = req.negative_prompt
    if sampling.get("steps") is not None and "num_inference_steps" in params:
        kwargs["num_inference_steps"] = sampling["steps"]
    if sampling.get("guidance") is not None and "guidance_scale" in params:
        kwargs["guidance_scale"] = sampling["guidance"]
    strength = (req.meta or {}).get("strength")
    if strength is not None and "strength" in params:
        kwargs["strength"] = float(strength)
    return kwargs
