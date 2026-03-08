import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AUTH_TOKEN_KEY = "media_copilot_auth_token";

export function LoginPage() {
  const navigate = useNavigate();
  const [apiKey, setApiKey] = useState("");

  function submit() {
    if (!apiKey.trim()) {
      return;
    }
    localStorage.setItem(AUTH_TOKEN_KEY, apiKey.trim());
    navigate("/", { replace: true });
  }

  return (
    <section style={{ maxWidth: 420, margin: "80px auto", display: "grid", gap: 12 }}>
      <h1>Sign In</h1>
      <p>Enter your API key to access AI Media Strategy Copilot.</p>
      <input value={apiKey} onChange={(event) => setApiKey(event.target.value)} placeholder="API key" />
      <button onClick={submit}>Continue</button>
    </section>
  );
}
