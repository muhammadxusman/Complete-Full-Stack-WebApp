import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

export default function UserDashboardPage() {
  const { user, token, updateProfile } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [form, setForm] = useState({
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    phone: user?.phone || "",
    city: user?.city || "",
    country: user?.country || "",
    bio: user?.bio || "",
  });
  const [message, setMessage] = useState("");

  const loadDashboard = () => {
    api.get("/dashboard/user", token).then((response) => setDashboard(response.data));
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    const response = await updateProfile(form);
    setMessage(response.message);
  };

  if (!dashboard) {
    return <main className="page-shell center-text">Loading dashboard...</main>;
  }

  return (
    <main className="page-shell">
      <section className="container section dashboard-grid">
        <div className="dashboard-sidebar glass-card">
          <p className="eyebrow">Welcome back</p>
          <h1>{dashboard.profile.full_name}</h1>
          <p>{dashboard.profile.email}</p>
          <div className="metric-list">
            <div><strong>{dashboard.reservation_count}</strong><span>Reservations</span></div>
            <div><strong>{dashboard.favorite_count}</strong><span>Favorites</span></div>
          </div>
          <Link to="/reserve" className="button">Book another appointment</Link>
        </div>

        <div className="dashboard-main">
          <section className="glass-card">
            <h2>Profile management</h2>
            <form className="luxury-form compact" onSubmit={submit}>
              <input value={form.first_name} onChange={(event) => setForm({ ...form, first_name: event.target.value })} placeholder="First name" />
              <input value={form.last_name} onChange={(event) => setForm({ ...form, last_name: event.target.value })} placeholder="Last name" />
              <input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Phone" />
              <input value={form.city} onChange={(event) => setForm({ ...form, city: event.target.value })} placeholder="City" />
              <input value={form.country} onChange={(event) => setForm({ ...form, country: event.target.value })} placeholder="Country" />
              <textarea value={form.bio} onChange={(event) => setForm({ ...form, bio: event.target.value })} rows="4" placeholder="Bio" />
              <button type="submit" className="button">Save profile</button>
              {message && <p className="form-message">{message}</p>}
            </form>
          </section>

          <section className="glass-card">
            <h2>Recent reservations</h2>
            {dashboard.recent_reservations.map((reservation) => (
              <article key={reservation.id} className="list-row">
                <div>
                  <strong>{reservation.vehicle?.title}</strong>
                  <span>{reservation.preferred_date} at {reservation.preferred_time}</span>
                </div>
                <span className={`status-pill ${reservation.status}`}>{reservation.status}</span>
              </article>
            ))}
          </section>

          <section className="glass-card">
            <h2>Favorites</h2>
            {dashboard.favorites.length ? (
              dashboard.favorites.map((favorite) => (
                <article key={favorite.id} className="list-row">
                  <div>
                    <strong>{favorite.vehicle.title}</strong>
                    <span>{favorite.vehicle.brand}</span>
                  </div>
                  <Link className="text-link" to={`/inventory/${favorite.vehicle.slug}`}>View</Link>
                </article>
              ))
            ) : (
              <p>No favorites yet. Explore inventory and build your shortlist.</p>
            )}
          </section>
        </div>
      </section>
    </main>
  );
}
