"""Write SSE event frames and drain a subscription queue."""

import json
import queue


def send_sse_event(handler, event: dict | None) -> None:
    chunk = b": keepalive\n\n" if event is None else f"data: {json.dumps(event)}\n\n".encode("utf-8")
    handler.wfile.write(chunk)
    handler.wfile.flush()


def drain_sse(handler, q: queue.Queue) -> None:
    while True:
        try:
            ev = q.get(timeout=15.0)
            send_sse_event(handler, ev)
            if ev.get("type") == "session_done":
                return
        except queue.Empty:
            send_sse_event(handler, None)
