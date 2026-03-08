from src.llm.chains.summary_chain import run_summary_chain


def test_summary_chain() -> None:
    result = run_summary_chain("cmp_001")
    assert "summary" in result
