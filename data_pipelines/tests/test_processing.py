from src.processing.chunker import chunk_text
from src.processing.normalizer import normalize_campaign_rows


def test_normalize() -> None:
    rows = [
        {
            "campaign_id": "c1",
            "ctr": "0.1",
            "cpc": "1.2",
            "conversions": "5",
            "spend": "20.0",
            "roas": "2.3",
            "date": "2026-03-01",
        }
    ]
    normalized = normalize_campaign_rows(rows)
    assert normalized[0]["conversions"] == 5


def test_chunk_text() -> None:
    chunks = chunk_text("a" * 1200, 200, 20)
    assert len(chunks) > 1
