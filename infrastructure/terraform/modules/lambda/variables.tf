variable "function_name" {
  type = string
}

variable "handler" {
  type = string
}

variable "runtime" {
  type = string
}

variable "filename" {
  type    = string
  default = "build/function.zip"
}

variable "execution_role_arn" {
  type    = string
  default = "arn:aws:iam::123456789012:role/lambda-execution-role"
}
