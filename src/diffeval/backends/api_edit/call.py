"""Dispatch cloud image editing across OpenAI, Google, BFL, fal.ai, and Replicate."""

from diffeval.backends.api_edit.input_b64 import load_input_b64
from diffeval.backends.api_edit.openai_edit import call_openai_edit
from diffeval.backends.api_edit.providers_edit import call_bfl_edit, call_google_edit
from diffeval.backends.api_edit.providers_hosted import call_fal_edit, call_replicate_edit


def call_provider_edit(req, config: dict, api_key: str):
    prov, model, timeout = config["provider"], config["model"], config["timeout"]
    raw_png, b64 = load_input_b64(req)
    data_uri = f"data:image/png;base64,{b64}"
    if prov == "openai":
        return call_openai_edit(req, raw_png, model, api_key, timeout)
    if prov == "google":
        return call_google_edit(req.prompt, b64, model, api_key, timeout)
    if prov == "bfl":
        return call_bfl_edit(req, b64, model, api_key, timeout)
    if prov == "fal":
        return call_fal_edit(req, data_uri, model, api_key, timeout)
    return call_replicate_edit(req, data_uri, model, api_key, timeout)
