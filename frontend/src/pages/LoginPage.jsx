import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@time2drive.com");
  const [password, setPassword] = useState("Admin123!");
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page-shell auth-shell">
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">Client access</p>
        <h1>Sign in</h1>
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Password" required />
        <button type="submit" className="button">Sign in</button>
        {error && <p className="form-message">{error}</p>}
        <Link to="/forgot-password" className="text-link">Forgot password?</Link>
        <p>New client? <Link to="/signup" className="text-link">Create an account</Link></p>
      </form>
    </main>
  );
}
