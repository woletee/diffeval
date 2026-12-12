"""Safe local file resolution for serving static UI assets and run outputs."""

import mimetypes
from pathlib import Path


def safe_file(root: Path, rel: str) -> tuple[Path | None, str]:
    target = (root / rel.lstrip("/")).resolve()
    if root.resolve() not in target.parents or not target.is_file():
        return None, "application/octet-stream"
    return target, mimetypes.guess_type(str(target))[0] or "application/octet-stream"
