import { useState } from "react";

import api from "../services/api";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/inquiries/newsletter", { email });
      setMessage(response.message);
      setEmail("");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <section className="newsletter-panel container">
      <div>
        <p className="eyebrow">Private list</p>
        <h3>Receive first access to new arrivals, allocation releases, and invite-only events.</h3>
      </div>
      <form className="newsletter-form" onSubmit={submit}>
        <input type="email" placeholder="Email address" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <button type="submit" className="button">Join</button>
      </form>
      {message && <p className="form-message">{message}</p>}
    </section>
  );
}
