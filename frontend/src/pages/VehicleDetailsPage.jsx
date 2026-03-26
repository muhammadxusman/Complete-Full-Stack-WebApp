import { CalendarDays, Gauge, HeartHandshake, Zap } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import SectionHeading from "../components/SectionHeading";
import VehicleCard from "../components/VehicleCard";
import api from "../services/api";

export default function VehicleDetailsPage() {
  const { slug } = useParams();
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get(`/vehicles/${slug}`).then((response) => setData(response.data)).catch(() => setData(null));
  }, [slug]);

  if (!data) {
    return <main className="page-shell center-text">Loading vehicle presentation...</main>;
  }

  const { vehicle, related } = data;

  return (
    <main className="page-shell">
      <section className="detail-hero">
        <img src={vehicle.hero_image} alt={vehicle.title} />
        <div className="detail-overlay" />
        <div className="container detail-copy">
          <p className="eyebrow">{vehicle.brand}</p>
          <h1>{vehicle.title}</h1>
          <p>{vehicle.description}</p>
          <div className="hero-actions">
            <Link to={`/reserve/${vehicle.slug}`} className="button">Reserve / test drive</Link>
            <span className="price-tag">
              {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(vehicle.price)}
            </span>
          </div>
        </div>
      </section>

      <section className="container section detail-grid">
        <div className="detail-panel">
          <SectionHeading eyebrow="Vehicle overview" title="A complete profile of specification, performance, and desirability." />
          <div className="spec-grid">
            <div><Gauge size={18} /> {vehicle.mileage.toLocaleString()} miles</div>
            <div><Zap size={18} /> {vehicle.horsepower} hp</div>
            <div><CalendarDays size={18} /> {vehicle.year}</div>
            <div><HeartHandshake size={18} /> {vehicle.condition}</div>
          </div>
          <div className="detail-columns">
            <div className="glass-card">
              <h3>Specifications</h3>
              <p>Transmission: {vehicle.transmission}</p>
              <p>Fuel Type: {vehicle.fuel_type}</p>
              <p>Body Type: {vehicle.body_type}</p>
              <p>Drivetrain: {vehicle.drivetrain}</p>
              <p>Engine: {vehicle.engine}</p>
              <p>Exterior: {vehicle.color}</p>
            </div>
            <div className="glass-card">
              <h3>Features</h3>
              {vehicle.features.map((feature) => (
                <p key={feature}>{feature}</p>
              ))}
            </div>
          </div>
        </div>

        <aside className="detail-sidebar">
          <div className="glass-card">
            <h3>Gallery</h3>
            <div className="gallery-grid">
              {vehicle.images.map((image) => (
                <img key={image} src={image} alt={vehicle.title} />
              ))}
            </div>
          </div>
          <div className="glass-card">
            <h3>Client reviews</h3>
            {vehicle.reviews.length ? (
              vehicle.reviews.map((review) => (
                <article key={review.id} className="review-card">
                  <strong>{review.title}</strong>
                  <span>{review.user.full_name}</span>
                  <p>{review.comment}</p>
                </article>
              ))
            ) : (
              <p>No reviews yet.</p>
            )}
          </div>
        </aside>
      </section>

      <section className="container section">
        <SectionHeading eyebrow="Related arrivals" title="More vehicles aligned with this specification brief." />
        <div className="grid cards-grid">
          {related.map((item) => (
            <VehicleCard key={item.id} vehicle={item} />
          ))}
        </div>
      </section>
    </main>
  );
}
