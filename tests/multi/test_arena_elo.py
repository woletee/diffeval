"""Blind A/B Arena persists votes, updates Elo ratings, and balances pairs."""

from diffeval.multi.arena import load_arena, record_vote
from diffeval.multi.arena_pair import next_blind_pair


def test_arena_votes_and_elo(tmp_path):
    mids = ["model-a", "model-b"]
    res1 = record_vote(tmp_path, mids, {"prompt_id": "p1", "seed": 0, "left_model": "model-a", "right_model": "model-b", "choice": "left"})
    assert res1["leaderboard"][0]["model_id"] == "model-a" and res1["leaderboard"][0]["elo"] > 1500
    res2 = record_vote(tmp_path, mids, {"prompt_id": "p1", "seed": 0, "left_model": "model-a", "right_model": "model-b", "choice": "tie"})
    loaded = load_arena(tmp_path, mids)
    assert len(loaded["votes"]) == 2 and res2["leaderboard"][0]["ties"] == 1
    sess = {"models": [{"id": "model-a", "status": "done"}, {"id": "model-b", "status": "done"}], "suite": {"prompts": [{"id": "p1"}]}, "seeds": [0]}
    pair = next_blind_pair(sess, loaded["votes"])
    assert pair and {pair["left_model"], pair["right_model"]} == {"model-a", "model-b"}
