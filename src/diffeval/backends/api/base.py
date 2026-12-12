"""Reusable Backend base class for async HTTP and local-server image providers."""

from diffeval.backends.api.describe_api import describe_api
from diffeval.backends.api.keys import resolve_key
from diffeval.backends.api.parallel import run_parallel
from diffeval.backends.api.pricing import estimate_cost


class ApiBackend:
    def __init__(self, name: str, config: dict, env_vars: tuple[str, ...], call_one, device: str = "api", require_key: bool = True):
        self._name, self.config, self._env, self._call, self._device, self._req_key = name, config, env_vars, call_one, device, require_key
        self._key = None

    def prepare(self) -> None:
        self._key = resolve_key(self.config, self._env, self._name, required=self._req_key)

    def generate(self, requests):
        cost = estimate_cost(self._name, self.config.get("pipeline"), self.config)
        return run_parallel(requests, lambda req: self._call(req, self.config, self._key), cost, self.config["concurrency"])

    def describe(self) -> dict:
        return describe_api(self._name, self.config, device=self._device)
