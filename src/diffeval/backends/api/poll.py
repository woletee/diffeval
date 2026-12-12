"""Poll an asynchronous API endpoint until completion or timeout."""

import time


def poll_until(fetch_fn, is_done, is_failed, interval: float = 1.0, timeout: float = 180.0) -> dict:
    deadline = time.monotonic() + timeout
    while True:
        data = fetch_fn()
        if is_done(data):
            return data
        err = is_failed(data)
        if err:
            raise RuntimeError(str(err))
        if time.monotonic() >= deadline:
            raise TimeoutError(f"Async generation timed out after {timeout:.0f}s.")
        time.sleep(interval)
