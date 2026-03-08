export const appConfig = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000/api/v1",
  awsRegion: import.meta.env.VITE_AWS_REGION ?? "us-east-1"
};
