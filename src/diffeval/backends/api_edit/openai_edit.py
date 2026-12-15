"""Build multipart/form-data body and POST to OpenAI /images/edits."""

import json
import urllib.request
import uuid

from diffeval.backends.api.aspect import openai_size
from diffeval.backends.api.decode import decode_image


def call_openai_edit(req, raw_png: bytes, model: str, api_key: str, timeout: float):
    boundary = f"diffeval-{uuid.uuid4().hex}"
    parts = [
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"model\"\r\n\r\n{model}\r\n".encode(),
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"prompt\"\r\n\r\n{req.prompt}\r\n".encode(),
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"size\"\r\n\r\n{openai_size(req.width, req.height)}\r\n".encode(),
        f"--{boundary}\r\nContent-Disposition: form-data; name=\"image\"; filename=\"input.png\"\r\nContent-Type: image/png\r\n\r\n".encode() + raw_png + b"\r\n",
        f"--{boundary}--\r\n".encode(),
    ]
    req_obj = urllib.request.Request("https://api.openai.com/v1/images/edits", data=b"".join(parts), headers={"Authorization": f"Bearer {api_key}", "Content-Type": f"multipart/form-data; boundary={boundary}"}, method="POST")
    with urllib.request.urlopen(req_obj, timeout=timeout) as resp:
        item = (json.loads(resp.read().decode("utf-8")).get("data") or [{}])[0]
    return decode_image(b64=item.get("b64_json"), url=item.get("url"), timeout=timeout)
