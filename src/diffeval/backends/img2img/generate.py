"""Run image-to-image generation for a list of requests."""

from diffeval.backends.img2img.call_kwargs import i2i_kwargs
from diffeval.backends.img2img.open_input import open_input_image


def generate_i2i(state: dict, requests):
    out = []
    pipe = state["pipe"]
    for req in requests:
        image = open_input_image(req)
        kwargs = i2i_kwargs(pipe, req, image, state["sampling"])
        out.append(pipe(**kwargs).images[0])
    return out
