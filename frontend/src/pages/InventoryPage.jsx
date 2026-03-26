import { Search } from "lucide-react";
import { useEffect, useState } from "react";

import SectionHeading from "../components/SectionHeading";
import VehicleCard from "../components/VehicleCard";
import api from "../services/api";

const initialFilters = {
  search: "",
  brand: "",
  body_type: "",
  fuel_type: "",
  transmission: "",
  sort: "featured",
  page: 1,
};

export default function InventoryPage() {
  const [vehicles, setVehicles] = useState([]);
  const [meta, setMeta] = useState({ pagination: {}, filters: {} });
  const [filters, setFilters] = useState(initialFilters);
  const [loading, setLoading] = useState(true);

  const fetchVehicles = async (nextFilters = filters) => {
    setLoading(true);
    const params = new URLSearchParams(nextFilters);
    const response = await api.get(`/vehicles?${params.toString()}`);
    setVehicles(response.data.items);
    setMeta(response.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchVehicles().catch(() => setLoading(false));
  }, []);

  const updateFilter = (key, value) => {
    const next = { ...filters, [key]: value, page: 1 };
    setFilters(next);
    fetchVehicles(next).catch(() => setLoading(false));
  };

  const goToPage = (page) => {
    const next = { ...filters, page };
    setFilters(next);
    fetchVehicles(next).catch(() => setLoading(false));
  };

  return (
    <main className="page-shell">
      <section className="container section">
        <SectionHeading
          eyebrow="Inventory"
          title="Search a hand-selected roster of luxury sedans, halo SUVs, and grand tourers."
          copy="Filter by brand, body style, powertrain, or transmission and reserve directly from the shortlist."
        />

        <div className="inventory-toolbar">
          <div className="search-field">
            <Search size={18} />
            <input
              value={filters.search}
              placeholder="Search brand, model, or title"
              onChange={(event) => updateFilter("search", event.target.value)}
            />
          </div>
          {["brand", "body_type", "fuel_type", "transmission"].map((key) => (
            <select key={key} value={filters[key]} onChange={(event) => updateFilter(key, event.target.value)}>
              <option value="">{key.replace("_", " ")}</option>
              {(meta.filters?.[`${key}s`] || meta.filters?.[key] || []).map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          ))}
          <select value={filters.sort} onChange={(event) => updateFilter("sort", event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price_asc">Price: Low to high</option>
            <option value="price_desc">Price: High to low</option>
            <option value="year_desc">Newest first</option>
          </select>
        </div>

        {loading ? (
          <div className="center-text">Loading inventory...</div>
        ) : (
          <>
            <div className="grid cards-grid">
              {vehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
            <div className="pagination">
              {Array.from({ length: meta.pagination.pages || 1 }, (_, index) => index + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  className={page === filters.page ? "active" : ""}
                  onClick={() => goToPage(page)}
                >
                  {page}
                </button>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
