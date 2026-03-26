import { useState } from "react";

import api from "../services/api";

export default function ContactPage() {
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    subject: "",
    inquiry_type: "contact",
    message: "",
  });
  const [status, setStatus] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.post("/inquiries", form);
      setStatus(response.message);
      setForm({ full_name: "", email: "", phone: "", subject: "", inquiry_type: "contact", message: "" });
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <main className="page-shell">
      <section className="container section form-section">
        <div className="form-intro">
          <p className="eyebrow">Contact</p>
          <h1>Speak with our concierge desk about sourcing, finance, reservation timing, or delivery.</h1>
          <p>Submit a general inquiry or choose financing to route the request appropriately.</p>
        </div>
        <form className="luxury-form" onSubmit={submit}>
          <input value={form.full_name} onChange={(event) => setForm({ ...form, full_name: event.target.value })} placeholder="Full name" required />
          <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" required />
          <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Phone number" />
          <input value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} placeholder="Subject" required />
          <select value={form.inquiry_type} onChange={(event) => setForm({ ...form, inquiry_type: event.target.value })}>
            <option value="contact">General inquiry</option>
            <option value="financing">Financing inquiry</option>
            <option value="sourcing">Vehicle sourcing</option>
          </select>
          <textarea value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder="How can we help?" rows="6" required />
          <button type="submit" className="button">Send inquiry</button>
          {status && <p className="form-message">{status}</p>}
        </form>
      </section>
    </main>
  );
}
