"""API, ComfyUI, and cost flags for diffeval run."""


def add_api_flags(parser) -> None:
    parser.add_argument("--api-key", dest="api_key", default=None)
    parser.add_argument("--base-url", dest="base_url", default=None)
    parser.add_argument("--concurrency", type=int, default=None)
    parser.add_argument("--cost-per-image", dest="cost_per_image", type=float, default=None)
    parser.add_argument("--workflow", default=None)
    parser.add_argument("--quality", default=None)
    parser.add_argument("--aspect-ratio", dest="aspect_ratio", default=None)
    parser.add_argument("--style", default=None)
    parser.add_argument("--timeout", type=float, default=None)
