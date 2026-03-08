def with_system_instructions(task: str, context: str) -> str:
    return f"Task: {task}\n\nContext:\n{context}\n\nReturn structured response."
