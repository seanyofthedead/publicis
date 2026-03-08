# Amplify Deployment

This guide covers deploying `frontend/` as a standalone React app on AWS Amplify.

## 1) Create Amplify App

1. Open Amplify Console -> New app -> Host web app.
2. Connect GitHub repository.
3. Set monorepo app root to `frontend`.

## 2) Build Specification

Use `frontend/amplify.yml`:
- install: `npm ci`
- build: `npm run build`
- artifact directory: `dist`

## 3) Environment Variables

Set in Amplify environment settings:

- `VITE_API_BASE_URL` (API Gateway URL + `/api/v1`)
- `VITE_AWS_REGION`
- `VITE_COGNITO_USER_POOL_ID` (optional now, required when auth enabled)
- `VITE_COGNITO_CLIENT_ID` (optional now, required when auth enabled)

## 4) Branch Strategy

- `main` -> production
- `staging` -> staging
- `develop` -> development preview

Enable auto-build and optionally PR previews.

## 5) Validation Checklist

- App loads dashboard route.
- API calls resolve against backend URL.
- Assistant route displays responses and citations.
- Environment variables are read at runtime.
