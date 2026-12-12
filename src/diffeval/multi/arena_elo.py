"""Compute Elo ratings and win/loss/tie stats from Blind A/B Arena votes."""


def _apply_vote(ra: dict, rb: dict, ch: str, k: float) -> None:
    ra["matches"], rb["matches"] = ra["matches"] + 1, rb["matches"] + 1
    if ch == "both_bad":
        ra["both_bad"], rb["both_bad"] = ra["both_bad"] + 1, rb["both_bad"] + 1
        return
    sa = 1.0 if ch == "left" else (0.0 if ch == "right" else 0.5)
    ea = 1.0 / (1.0 + 10.0 ** ((rb["elo"] - ra["elo"]) / 400.0))
    ra["elo"], rb["elo"] = ra["elo"] + k * (sa - ea), rb["elo"] + k * ((1.0 - sa) - (1.0 - ea))
    key_a, key_b = ("wins", "losses") if ch == "left" else (("losses", "wins") if ch == "right" else ("ties", "ties"))
    ra[key_a], rb[key_b] = ra[key_a] + 1, rb[key_b] + 1


def compute_elo(model_ids: list[str], votes: list[dict], k: float = 32.0) -> list[dict]:
    rows = {mid: {"model_id": mid, "elo": 1500.0, "wins": 0, "losses": 0, "ties": 0, "both_bad": 0, "matches": 0} for mid in model_ids}
    for v in votes:
        a, b, ch = v.get("left_model"), v.get("right_model"), v.get("choice")
        if a in rows and b in rows and a != b and ch in {"left", "right", "tie", "both_bad"}:
            _apply_vote(rows[a], rows[b], ch, k)
    out = [{**r, "elo": round(r["elo"], 1), "win_rate": round(r["wins"] / r["matches"], 4) if r["matches"] else None} for r in rows.values()]
    return sorted(out, key=lambda r: (-r["elo"], -r["wins"], r["model_id"]))
