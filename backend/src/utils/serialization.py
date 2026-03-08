import json
from typing import Any


def to_json(payload: dict[str, Any]) -> str:
    return json.dumps(payload, default=str)
