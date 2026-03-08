# Infrastructure

Infrastructure as Code for deploying the AI Media Strategy Copilot on AWS.

## Layout

- `terraform/`: Core stack and reusable modules.
- `cloudformation/amplify-hosting.yml`: Optional Amplify stack bootstrap.

## Terraform Flow

1. `cd infrastructure/terraform`
2. `terraform init`
3. `terraform plan -var-file=environments/dev.tfvars`
4. `terraform apply -var-file=environments/dev.tfvars`
