import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useCompare } from "../context/CompareContext";
import api from "../services/api";

export default function CompareDrawer() {
  const { vehicleIds, clearCompare } = useCompare();
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    if (!vehicleIds.length) {
      setVehicles([]);
      return;
    }
    api
      .get(`/vehicles/compare?ids=${vehicleIds.join(",")}`)
      .then((response) => setVehicles(response.data))
      .catch(() => setVehicles([]));
  }, [vehicleIds]);

  if (!vehicleIds.length) return null;

  return (
    <div className="compare-drawer">
      <div>
        <p className="eyebrow">Compare vehicles</p>
        <h4>Shortlist in view</h4>
      </div>
      <div className="compare-items">
        {vehicles.map((vehicle) => (
          <div key={vehicle.id} className="compare-item">
            <img src={vehicle.hero_image} alt={vehicle.title} />
            <div>
              <strong>{vehicle.brand}</strong>
              <span>{vehicle.model}</span>
            </div>
          </div>
        ))}
      </div>
      <button type="button" className="ghost-button" onClick={clearCompare}>
        Clear
      </button>
      <Link to="/inventory" className="button button-small">
        Compare in inventory
      </Link>
    </div>
  );
}
