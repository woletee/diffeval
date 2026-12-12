"""Thread-safe pub/sub event hub for live SSE progress streaming."""

import queue
import threading


class EventHub:
    def __init__(self):
        self._lock, self._subs, self._history = threading.Lock(), {}, {}

    def publish(self, session_id: str, event: dict) -> None:
        with self._lock:
            self._history.setdefault(session_id, []).append(event)
            targets = list(self._subs.get(session_id, []))
        for q in targets:
            q.put(event)

    def subscribe(self, session_id: str) -> tuple[list[dict], queue.Queue]:
        q: queue.Queue = queue.Queue()
        with self._lock:
            self._subs.setdefault(session_id, []).append(q)
            return list(self._history.get(session_id, [])), q

    def unsubscribe(self, session_id: str, q: queue.Queue) -> None:
        with self._lock:
            if q in (subs := self._subs.get(session_id, [])):
                subs.remove(q)
