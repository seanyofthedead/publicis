PYTHON ?= python

.PHONY: backend-test backend-lint frontend-lint pipeline-test eval

backend-test:
	cd backend && pytest

backend-lint:
	cd backend && ruff check src tests

frontend-lint:
	cd frontend && npm run lint

pipeline-test:
	cd data_pipelines && pytest

eval:
	cd evaluation && pytest
