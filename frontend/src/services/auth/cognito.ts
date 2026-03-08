import { amplifyConfig } from "../../config/amplify";

export interface AuthConfig {
  userPoolId?: string;
  clientId?: string;
}

export function getAuthConfig(): AuthConfig {
  return {
    userPoolId: amplifyConfig.userPoolId,
    clientId: amplifyConfig.clientId,
  };
}
