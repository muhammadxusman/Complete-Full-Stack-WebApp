import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const initialForm = {
  vehicle_id: "",
  full_name: "",
  email: "",
  phone: "",
  preferred_date: "",
  preferred_time: "",
  reservation_type: "test_drive",
  notes: "",
};

export default function ReservationPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { token, user } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/vehicles?per_page=20")
      .then((response) => {
        setVehicles(response.data.items);
        const selected = response.data.items.find((item) => item.slug === slug);
        setForm((prev) => ({
          ...prev,
          vehicle_id: selected?.id || prev.vehicle_id,
          full_name: user ? `${user.first_name} ${user.last_name}` : prev.full_name,
          email: user?.email || prev.email,
          phone: user?.phone || prev.phone,
        }));
      })
      .catch(() => setVehicles([]));
  }, [slug, user]);

  const submit = async (event) => {
    event.preventDefault();
    if (!token) {
      navigate("/login");
      return;
    }
    try {
      const response = await api.post("/reservations", form, token);
      setMessage(response.message);
      setForm((prev) => ({ ...initialForm, full_name: prev.full_name, email: prev.email, phone: prev.phone }));
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <main className="page-shell">
      <section className="container section form-section">
        <div className="form-intro">
          <p className="eyebrow">Reservation desk</p>
          <h1>Schedule a private test drive or secure a vehicle before it leaves the floor.</h1>
          <p>Every reservation is routed to our concierge team for fast confirmation and bespoke follow-up.</p>
        </div>
        <form className="luxury-form" onSubmit={submit}>
          <select value={form.vehicle_id} onChange={(event) => setForm({ ...form, vehicle_id: Number(event.target.value) })} required>
            <option value="">Select vehicle</option>
            {vehicles.map((vehicle) => (
              <option key={vehicle.id} value={vehicle.id}>
                {vehicle.title}
              </option>
            ))}
          </select>
          <input value={form.full_name} onChange={(event) => setForm({ ...form, full_name: event.target.value })} placeholder="Full name" required />
          <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" required />
          <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Phone number" required />
          <input type="date" value={form.preferred_date} onChange={(event) => setForm({ ...form, preferred_date: event.target.value })} required />
          <input type="time" value={form.preferred_time} onChange={(event) => setForm({ ...form, preferred_time: event.target.value })} required />
          <select value={form.reservation_type} onChange={(event) => setForm({ ...form, reservation_type: event.target.value })}>
            <option value="test_drive">Test drive</option>
            <option value="reservation">Vehicle reservation</option>
            <option value="consultation">Concierge consultation</option>
          </select>
          <textarea value={form.notes} onChange={(event) => setForm({ ...form, notes: event.target.value })} placeholder="Notes, preferences, or finance request" rows="5" />
          <button type="submit" className="button">Submit reservation</button>
          {message && <p className="form-message">{message}</p>}
        </form>
      </section>
    </main>
  );
}
