from typing import Protocol


class Ingester(Protocol):
    def ingest(self) -> list[dict]: ...
