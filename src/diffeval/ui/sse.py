"""Stream Server-Sent Events (SSE) for a live evaluation session."""

from diffeval.ui.sse_write import drain_sse, send_sse_event


def stream_sse(handler, hub, session_id: str) -> None:
    handler.send_response(200)
    for k, v in (("Content-Type", "text/event-stream"), ("Cache-Control", "no-cache"), ("Connection", "keep-alive")):
        handler.send_header(k, v)
    handler.end_headers()
    history, q = hub.subscribe(session_id)
    try:
        for ev in history:
            send_sse_event(handler, ev)
        drain_sse(handler, q)
    except (BrokenPipeError, ConnectionResetError, OSError):
        pass
    finally:
        hub.unsubscribe(session_id, q)
