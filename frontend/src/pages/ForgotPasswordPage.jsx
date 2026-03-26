import { useState } from "react";

import api from "../services/api";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("");

  const requestToken = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/auth/forgot-password", { email });
      setToken(response.data?.reset_token || "");
      setStatus(response.message);
    } catch (error) {
      setStatus(error.message);
    }
  };

  const resetPassword = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/auth/reset-password", { token, password });
      setStatus(response.message);
      setPassword("");
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <main className="page-shell auth-shell">
      <div className="auth-card">
        <p className="eyebrow">Password recovery</p>
        <h1>Reset access</h1>
        <form onSubmit={requestToken} className="stack-form">
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" required />
          <button type="submit" className="button">Generate reset token</button>
        </form>
        <form onSubmit={resetPassword} className="stack-form">
          <input value={token} onChange={(event) => setToken(event.target.value)} placeholder="Reset token" required />
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="New password" required />
          <button type="submit" className="button">Reset password</button>
        </form>
        {status && <p className="form-message">{status}</p>}
      </div>
    </main>
  );
}
