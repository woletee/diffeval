"""Parse and evaluate --fail-below metric=threshold CI regression gates."""


def parse_thresholds(specs: list[str] | None) -> list[tuple[str, float]]:
    rules: list[tuple[str, float]] = []
    for raw in specs or []:
        name, sep, val = str(raw).partition("=")
        if not sep or not name.strip():
            raise ValueError(f"Invalid --fail-below rule {raw!r}; expected metric=value")
        rules.append((name.strip(), float(val)))
    return rules


def check_thresholds(aggregate: dict, rules: list[tuple[str, float]]) -> list[str]:
    failures: list[str] = []
    for metric, minimum in rules:
        row = aggregate.get(metric)
        if not row or row.get("status") != "ok" or row.get("mean") is None:
            failures.append(f"gate failed: {metric} status={row.get('status') if row else 'missing'} (< {minimum})")
        elif float(row["mean"]) < minimum:
            failures.append(f"gate failed: {metric}={row['mean']:.4f} < {minimum:.4f}")
    return failures
