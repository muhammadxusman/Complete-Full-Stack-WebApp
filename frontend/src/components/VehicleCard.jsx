import { motion } from "framer-motion";
import { Heart, Scale } from "lucide-react";
import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useCompare } from "../context/CompareContext";
import api from "../services/api";

function formatPrice(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export default function VehicleCard({ vehicle, onFavorite }) {
  const { token } = useAuth();
  const { vehicleIds, toggleCompare } = useCompare();

  const handleFavorite = async () => {
    if (!token) return;
    await api.post(`/vehicles/${vehicle.id}/favorite`, {}, token);
    onFavorite?.();
  };

  return (
    <motion.article
      className="vehicle-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
    >
      <div className="vehicle-media">
        <img src={vehicle.hero_image} alt={vehicle.title} />
        <div className="vehicle-actions">
          <button type="button" className="icon-button" onClick={handleFavorite}>
            <Heart size={16} />
          </button>
          <button
            type="button"
            className={`icon-button ${vehicleIds.includes(vehicle.id) ? "active" : ""}`}
            onClick={() => toggleCompare(vehicle.id)}
          >
            <Scale size={16} />
          </button>
        </div>
      </div>
      <div className="vehicle-content">
        <div className="vehicle-meta">
          <span>{vehicle.brand}</span>
          <span>{vehicle.year}</span>
        </div>
        <h3>{vehicle.title}</h3>
        <div className="vehicle-specs">
          <span>{vehicle.body_type}</span>
          <span>{vehicle.transmission}</span>
          <span>{vehicle.fuel_type}</span>
        </div>
        <div className="vehicle-footer">
          <strong>{formatPrice(vehicle.price)}</strong>
          <Link to={`/inventory/${vehicle.slug}`} className="text-link">
            Explore
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
