resource "aws_lambda_function" "this" {
  function_name = var.function_name
  role          = var.execution_role_arn
  handler       = var.handler
  runtime       = var.runtime
  filename      = var.filename
}
