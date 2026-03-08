from dataclasses import dataclass


@dataclass(slots=True)
class LlmScore:
    groundedness: float
    actionability: float
    clarity: float

    @property
    def overall(self) -> float:
        return (self.groundedness + self.actionability + self.clarity) / 3.0
