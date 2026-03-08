# Deployment

This project supports independent deployment of data pipelines, backend APIs, and frontend UI.

## AWS Service Mapping

- **S3**: raw and processed datasets.
- **Lambda**: ingestion jobs, embedding jobs, API handlers.
- **API Gateway**: public REST interface for frontend and integrations.
- **DynamoDB**: metadata, correlations, and conversational session artifacts.
- **OpenSearch Serverless**: vector retrieval for RAG.
- **Bedrock**: LLM generation + embedding models.
- **EventBridge**: pipeline schedules.
- **Step Functions**: optional orchestration for chained jobs.
- **CloudWatch**: logs, metrics, alarms.
- **Amplify**: React frontend hosting.

## Deployment Strategy

1. Apply infrastructure with Terraform.
2. Deploy backend package/container.
3. Deploy pipeline Lambdas.
4. Configure environment variables and secrets.
5. Connect frontend repo path to Amplify and deploy.

## Environment Separation

- `dev`: rapid iteration, smaller limits.
- `staging`: production-like integration testing.
- `prod`: hardened IAM, alarms, and release controls.

## Required Runtime Configuration

- Backend: model IDs, vector endpoint/index, DynamoDB table names, S3 buckets.
- Frontend: API base URL, region, optional Cognito values.
- Pipelines: source credentials and ingestion schedules.
