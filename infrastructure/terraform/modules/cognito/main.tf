resource "aws_cognito_user_pool" "this" {
  name = var.user_pool_name
}
