FROM python:3.11-slim

WORKDIR /app
COPY pyproject.toml /app/
COPY src /app/src
RUN pip install --no-cache-dir -e .

CMD ["python", "-m", "src.handlers.kaggle_handler"]
