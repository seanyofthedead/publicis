variable "project_name" {
  type        = string
  description = "Project identifier used for resource naming."
}

variable "environment" {
  type        = string
  description = "Deployment environment (dev|staging|prod)."
}

variable "aws_region" {
  type        = string
  description = "AWS region."
  default     = "us-east-1"
}
