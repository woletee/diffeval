"""Missing BYO API key raises a clear error naming the env var."""

import pytest

from diffeval.backends.openai.backend import OpenAIBackend


def test_missing_api_key_message(monkeypatch):
    monkeypatch.delenv("OPENAI_API_KEY", raising=False)
    be = OpenAIBackend.from_config({})
    with pytest.raises(RuntimeError, match="OPENAI_API_KEY"):
        be.prepare()
