output "s3_bucket_name" {
  value = module.data_s3.bucket_name
}

output "dynamodb_table_name" {
  value = module.metadata_dynamodb.table_name
}

output "api_gateway_id" {
  value = module.api_gateway.api_id
}

output "api_gateway_invoke_url" {
  value = module.api_gateway.invoke_url
}

output "cognito_user_pool_id" {
  value = module.auth_cognito.user_pool_id
}

output "backend_lambda_arn" {
  value = module.backend_lambda.function_arn
}

output "kaggle_ingest_lambda_arn" {
  value = module.kaggle_ingest_lambda.function_arn
}

output "gdelt_ingest_lambda_arn" {
  value = module.gdelt_ingest_lambda.function_arn
}

output "embedding_processor_lambda_arn" {
  value = module.embedding_processor_lambda.function_arn
}
