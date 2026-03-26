import { useEffect, useState } from "react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const vehicleTemplate = {
  title: "",
  slug: "",
  brand: "",
  model: "",
  year: 2024,
  price: 0,
  mileage: 0,
  transmission: "Automatic",
  fuel_type: "Gasoline",
  condition: "New",
  body_type: "SUV",
  drivetrain: "AWD",
  engine: "",
  horsepower: 0,
  color: "",
  interior: "",
  stock_number: "",
  featured: false,
  available: true,
  hero_image: "",
  images: "",
  features: "",
  description: "",
  specs: "",
};

export default function AdminDashboardPage() {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [users, setUsers] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [form, setForm] = useState(vehicleTemplate);
  const [status, setStatus] = useState("");

  const load = async () => {
    const [dashboard, vehicleRes, reservationRes, userRes, inquiryRes] = await Promise.all([
      api.get("/dashboard/admin", token),
      api.get("/admin/vehicles", token),
      api.get("/reservations", token),
      api.get("/admin/users", token),
      api.get("/inquiries", token),
    ]);
    setStats(dashboard.data.stats);
    setVehicles(vehicleRes.data);
    setReservations(reservationRes.data);
    setUsers(userRes.data);
    setInquiries(inquiryRes.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submitVehicle = async (event) => {
    event.preventDefault();
    const payload = {
      ...form,
      images: typeof form.images === "string" ? form.images.split("\n").filter(Boolean) : form.images,
      features: typeof form.features === "string" ? form.features.split("\n").filter(Boolean) : form.features,
      specs: typeof form.specs === "string" && form.specs ? JSON.parse(form.specs) : form.specs,
    };
    try {
      const response = await api.post("/admin/vehicles", payload, token);
      setStatus(response.message);
      setForm(vehicleTemplate);
      load();
    } catch (error) {
      setStatus(error.message);
    }
  };

  const deleteVehicle = async (id) => {
    await api.delete(`/admin/vehicles/${id}`, token);
    load();
  };

  const updateReservation = async (id, statusValue) => {
    await api.put(`/reservations/${id}`, { status: statusValue }, token);
    load();
  };

  const updateInquiry = async (id, statusValue) => {
    await api.put(`/inquiries/${id}`, { status: statusValue }, token);
    load();
  };

  if (!stats) {
    return <main className="page-shell center-text">Loading admin suite...</main>;
  }

  return (
    <main className="page-shell">
      <section className="container section dashboard-main">
        <div className="stats-grid">
          {Object.entries(stats).map(([key, value]) => (
            <article key={key} className="glass-card">
              <span className="eyebrow">{key}</span>
              <h2>{value}</h2>
            </article>
          ))}
        </div>

        <section className="glass-card">
          <h2>Add vehicle</h2>
          <form className="luxury-form compact" onSubmit={submitVehicle}>
            {["title", "slug", "brand", "model", "year", "price", "mileage", "transmission", "fuel_type", "condition", "body_type", "drivetrain", "engine", "horsepower", "color", "interior", "stock_number", "hero_image"].map((field) => (
              <input
                key={field}
                value={form[field]}
                onChange={(event) => setForm({ ...form, [field]: event.target.value })}
                placeholder={field.replace("_", " ")}
                required={["title", "slug", "brand", "model", "price", "hero_image", "stock_number"].includes(field)}
              />
            ))}
            <textarea value={form.features} onChange={(event) => setForm({ ...form, features: event.target.value })} placeholder="Features, one per line" rows="4" />
            <textarea value={form.images} onChange={(event) => setForm({ ...form, images: event.target.value })} placeholder="Image URLs, one per line" rows="4" />
            <textarea value={form.specs} onChange={(event) => setForm({ ...form, specs: event.target.value })} placeholder='Specs JSON, e.g. {"top_speed":"190 mph"}' rows="4" />
            <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Description" rows="5" required />
            <button type="submit" className="button">Create vehicle</button>
            {status && <p className="form-message">{status}</p>}
          </form>
        </section>

        <section className="glass-card">
          <h2>Vehicle management</h2>
          {vehicles.map((vehicle) => (
            <article key={vehicle.id} className="list-row">
              <div>
                <strong>{vehicle.title}</strong>
                <span>{vehicle.stock_number}</span>
              </div>
              <button type="button" className="ghost-button" onClick={() => deleteVehicle(vehicle.id)}>
                Delete
              </button>
            </article>
          ))}
        </section>

        <section className="glass-card">
          <h2>Reservation management</h2>
          {reservations.map((reservation) => (
            <article key={reservation.id} className="list-row">
              <div>
                <strong>{reservation.full_name}</strong>
                <span>{reservation.vehicle?.title}</span>
              </div>
              <select value={reservation.status} onChange={(event) => updateReservation(reservation.id, event.target.value)}>
                <option value="pending">pending</option>
                <option value="confirmed">confirmed</option>
                <option value="completed">completed</option>
                <option value="cancelled">cancelled</option>
              </select>
            </article>
          ))}
        </section>

        <section className="glass-card">
          <h2>User management</h2>
          {users.map((listedUser) => (
            <article key={listedUser.id} className="list-row">
              <div>
                <strong>{listedUser.full_name}</strong>
                <span>{listedUser.email} · {listedUser.role}</span>
              </div>
            </article>
          ))}
        </section>

        <section className="glass-card">
          <h2>Inquiries</h2>
          {inquiries.map((inquiry) => (
            <article key={inquiry.id} className="list-row">
              <div>
                <strong>{inquiry.subject}</strong>
                <span>{inquiry.full_name} · {inquiry.inquiry_type}</span>
              </div>
              <select value={inquiry.status} onChange={(event) => updateInquiry(inquiry.id, event.target.value)}>
                <option value="new">new</option>
                <option value="in_progress">in progress</option>
                <option value="resolved">resolved</option>
              </select>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
