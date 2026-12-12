"""Sample the next least-compared randomized blind pair for the Arena."""

import itertools
import random


def next_blind_pair(session_data: dict, votes: list[dict]) -> dict | None:
    done = [m["id"] for m in session_data.get("models", []) if m.get("status") == "done"]
    prompts = [p["id"] for p in (session_data.get("suite") or {}).get("prompts", [])]
    seeds = session_data.get("seeds") or [0]
    if len(done) < 2 or not prompts:
        return None
    counts = {}
    for v in votes:
        key = (tuple(sorted((v["left_model"], v["right_model"]))), v["prompt_id"], int(v.get("seed", 0)))
        counts[key] = counts.get(key, 0) + 1
    cands = [(pair, pid, int(sd)) for pair in itertools.combinations(done, 2) for pid in prompts for sd in seeds]
    min_c = min(counts.get((tuple(sorted(p)), pid, sd), 0) for p, pid, sd in cands)
    (a, b), pid, sd = random.choice([c for c in cands if counts.get((tuple(sorted(c[0])), c[1], c[2]), 0) == min_c])
    left, right = (a, b) if random.random() < 0.5 else (b, a)
    return {"prompt_id": pid, "seed": sd, "left_model": left, "right_model": right}
