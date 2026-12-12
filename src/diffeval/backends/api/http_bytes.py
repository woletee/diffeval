"""Download raw bytes from a URL with retry on transient failures."""

import time
import urllib.error
import urllib.request

_RETRYABLE = {429, 500, 502, 503, 504}


def fetch_bytes(url: str, headers: dict | None = None, timeout: float = 120.0, retries: int = 2) -> bytes:
    for attempt in range(retries + 1):
        req = urllib.request.Request(url, headers=headers or {}, method="GET")
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read()
        except urllib.error.HTTPError as exc:
            if exc.code in _RETRYABLE and attempt < retries:
                time.sleep(min(2.0 ** attempt, 8.0))
                continue
            raise RuntimeError(f"HTTP {exc.code} downloading {url}") from exc
