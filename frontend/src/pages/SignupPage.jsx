import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function SignupPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    phone: "",
    city: "",
    country: "",
  });
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page-shell auth-shell">
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">New member</p>
        <h1>Create your account</h1>
        <input value={form.first_name} onChange={(event) => setForm({ ...form, first_name: event.target.value })} placeholder="First name" required />
        <input value={form.last_name} onChange={(event) => setForm({ ...form, last_name: event.target.value })} placeholder="Last name" required />
        <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" required />
        <input type="password" value={form.password} onChange={(event) => setForm({ ...form, password: event.target.value })} placeholder="Password" required />
        <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Phone" />
        <input value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} placeholder="City" />
        <input value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })} placeholder="Country" />
        <button type="submit" className="button">Create account</button>
        {error && <p className="form-message">{error}</p>}
        <p>Already registered? <Link to="/login" className="text-link">Sign in</Link></p>
      </form>
    </main>
  );
}
