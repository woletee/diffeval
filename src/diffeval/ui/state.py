"""UI runtime state and background multi-model session launcher."""

from datetime import datetime, timezone
from pathlib import Path
import threading

from diffeval.multi.run_parallel import run_multi
from diffeval.multi.suite_from_prompts import suite_from_payload
from diffeval.multi.target import slugify
from diffeval.ui.events import EventHub


class UIState:
    def __init__(self, outputs_root: Path):
        self.outputs_root, self.hub = Path(outputs_root), EventHub()

    def launch(self, data: dict) -> dict:
        suite = suite_from_payload(data)
        targets = data.get("targets") or [{"backend": "dummy", "label": "Dummy Smoke"}]
        stamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S")
        sid = f"{stamp}-{slugify(suite.name)}"
        sdir = self.outputs_root / sid
        opts = {"seeds": tuple(int(s) for s in data["seeds"]) if data.get("seeds") else None, "metrics": tuple(data["metrics"]) if data.get("metrics") else None, "width": int(data["width"]) if data.get("width") else None, "height": int(data["height"]) if data.get("height") else None, "negative_prompt": data.get("negative_prompt") or None}
        threading.Thread(target=run_multi, args=(suite, targets, sdir, opts, lambda ev: self.hub.publish(sid, ev)), daemon=True).start()
        return {"session_id": sid, "status": "running"}
