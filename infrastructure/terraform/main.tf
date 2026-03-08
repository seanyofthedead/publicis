locals {
  prefix = "${var.project_name}-${var.environment}"
  lambda_policy_json = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect   = "Allow"
        Action   = ["logs:CreateLogGroup", "logs:CreateLogStream", "logs:PutLogEvents"]
        Resource = "*"
      },
      {
        Effect   = "Allow"
        Action   = ["s3:GetObject", "s3:PutObject", "s3:ListBucket"]
        Resource = "*"
      },
      {
        Effect   = "Allow"
        Action   = ["dynamodb:PutItem", "dynamodb:GetItem", "dynamodb:Query", "dynamodb:Scan"]
        Resource = "*"
      },
      {
        Effect   = "Allow"
        Action   = ["bedrock:InvokeModel"]
        Resource = "*"
      }
    ]
  })
}

module "data_s3" {
  source      = "./modules/s3"
  bucket_name = "${local.prefix}-data"
}

module "metadata_dynamodb" {
  source     = "./modules/dynamodb"
  table_name = "${local.prefix}-metadata"
}

module "vector_opensearch" {
  source          = "./modules/opensearch"
  collection_name = "${local.prefix}-vectors"
}

module "api_gateway" {
  source               = "./modules/api_gateway"
  name                 = "${local.prefix}-api"
  lambda_invoke_arn    = module.backend_lambda.invoke_arn
  lambda_function_name = module.backend_lambda.function_name
  stage_name           = "v1"
}

module "backend_lambda" {
  source        = "./modules/lambda"
  function_name = "${local.prefix}-backend-api"
  handler       = "handler.lambda_handler"
  runtime       = "python3.11"
  execution_role_arn = module.lambda_iam.role_arn
}

module "kaggle_ingest_lambda" {
  source             = "./modules/lambda"
  function_name      = "${local.prefix}-kaggle-ingest"
  handler            = "handler.handler"
  runtime            = "python3.11"
  filename           = "build/kaggle_ingest.zip"
  execution_role_arn = module.lambda_iam.role_arn
}

module "gdelt_ingest_lambda" {
  source             = "./modules/lambda"
  function_name      = "${local.prefix}-gdelt-ingest"
  handler            = "handler.handler"
  runtime            = "python3.11"
  filename           = "build/gdelt_ingest.zip"
  execution_role_arn = module.lambda_iam.role_arn
}

module "embedding_processor_lambda" {
  source             = "./modules/lambda"
  function_name      = "${local.prefix}-embedding-processor"
  handler            = "handler.handler"
  runtime            = "python3.11"
  filename           = "build/embedding_processor.zip"
  execution_role_arn = module.lambda_iam.role_arn
}

module "kaggle_schedule" {
  source              = "./modules/eventbridge"
  name                = "${local.prefix}-kaggle-daily"
  schedule_expression = "cron(0 2 * * ? *)"
  target_lambda_arn   = module.kaggle_ingest_lambda.function_arn
  target_lambda_name  = module.kaggle_ingest_lambda.function_name
}

module "gdelt_schedule" {
  source              = "./modules/eventbridge"
  name                = "${local.prefix}-gdelt-hourly"
  schedule_expression = "cron(0 * * * ? *)"
  target_lambda_arn   = module.gdelt_ingest_lambda.function_arn
  target_lambda_name  = module.gdelt_ingest_lambda.function_name
}

module "auth_cognito" {
  source         = "./modules/cognito"
  user_pool_name = "${local.prefix}-users"
}

module "lambda_iam" {
  source      = "./modules/iam"
  name        = local.prefix
  policy_json = local.lambda_policy_json
}
