from typing import Protocol


class Repository(Protocol):
    def health(self) -> bool: ...
