"""Run image-to-image generation and wrap outputs as Sample objects."""

from diffeval.backends.img2img.call_kwargs import i2i_kwargs
from diffeval.backends.img2img.open_input import open_input_image
from diffeval.types.sample import Sample


def generate_i2i(state: dict, requests):
    out = []
    pipe = state["pipe"]
    for req in requests:
        image = open_input_image(req)
        gen = pipe(**i2i_kwargs(pipe, req, image, state["sampling"])).images[0]
        out.append(Sample(req.prompt_id, req.prompt, req.seed, req.width, req.height, gen, None, req.negative_prompt, req.meta))
    return out
