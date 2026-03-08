import { getAuthConfig } from "../../services/auth/cognito";

export function SettingsPage() {
  const auth = getAuthConfig();
  return (
    <section style={{ display: "grid", gap: 8 }}>
      <h1>Settings</h1>
      <p>Environment and deployment settings for Amplify and API integration.</p>
      <ul>
        <li>Cognito User Pool: {auth.userPoolId ?? "Not configured"}</li>
        <li>Cognito Client ID: {auth.clientId ?? "Not configured"}</li>
      </ul>
    </section>
  );
}
