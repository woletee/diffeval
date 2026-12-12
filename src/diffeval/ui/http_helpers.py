"""HTTP JSON and binary response helpers."""

import json


def send_bytes(handler, raw: bytes, content_type: str, code: int = 200) -> None:
    handler.send_response(code)
    handler.send_header("Content-Type", content_type)
    handler.send_header("Content-Length", str(len(raw)))
    handler.end_headers()
    handler.wfile.write(raw)


def send_json(handler, payload: dict | list, code: int = 200) -> None:
    send_bytes(handler, json.dumps(payload).encode("utf-8"), "application/json; charset=utf-8", code)


def read_json(handler) -> dict:
    length = int(handler.headers.get("Content-Length") or 0)
    return json.loads(handler.rfile.read(length).decode("utf-8")) if length > 0 else {}
