"""Stdlib JSON HTTP helper with retry on transient 429/5xx responses."""

import json
import time
import urllib.error
import urllib.request

_RETRYABLE = {429, 500, 502, 503, 504}


def request_json(url: str, method: str = "POST", headers: dict | None = None, body: dict | None = None, timeout: float = 120.0, retries: int = 2) -> dict:
    data = None if body is None else json.dumps(body).encode("utf-8")
    hdrs = {"Accept": "application/json", **({"Content-Type": "application/json"} if data else {}), **(headers or {})}
    for attempt in range(retries + 1):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=hdrs, method=method), timeout=timeout) as resp:
                raw = resp.read().decode("utf-8")
                return json.loads(raw) if raw.strip() else {}
        except urllib.error.HTTPError as exc:
            detail = exc.read().decode("utf-8", errors="replace")[:400]
            if exc.code in _RETRYABLE and attempt < retries:
                time.sleep(min(2.0 ** attempt, 8.0))
                continue
            raise RuntimeError(f"HTTP {exc.code} from {url}: {detail}") from exc
