"""Load an image-to-image diffusers pipeline and move it to device."""


def load_i2i_pipe(pipeline_id: str, kwargs: dict, device: str):
    from diffusers import AutoPipelineForImage2Image, DiffusionPipeline
    try:
        return AutoPipelineForImage2Image.from_pretrained(pipeline_id, **kwargs).to(device)
    except ValueError:
        return DiffusionPipeline.from_pretrained(pipeline_id, **kwargs).to(device)


def prepare_i2i(config: dict) -> dict:
    from diffeval.backends.diffusers import attention_apply, coerce_dtype, dtype_name, load_kwargs, missing_dep, pick_device, sampling
    missing_dep.require_diffusers()
    device = pick_device.pick_device(config.get("device"))
    dtype, name = coerce_dtype.coerce_dtype(config.get("dtype"), device)
    pipe = load_i2i_pipe(config["pipeline"], load_kwargs.load_kwargs(config, dtype), device)
    seen = dtype_name.label(getattr(pipe, "dtype", None)) or name
    attention = attention_apply.apply_attention(pipe, config.get("attention"))
    return {"pipe": pipe, "device": device, "dtype_text": seen, "sampling": sampling.sampling(config), "attention": attention}
