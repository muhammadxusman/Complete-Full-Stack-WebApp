import { createContext, useContext, useMemo, useState } from "react";

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [vehicleIds, setVehicleIds] = useState(() => {
    const stored = localStorage.getItem("time2drive_compare");
    return stored ? JSON.parse(stored) : [];
  });

  const persist = (next) => {
    setVehicleIds(next);
    localStorage.setItem("time2drive_compare", JSON.stringify(next));
  };

  const toggleCompare = (id) => {
    const next = vehicleIds.includes(id)
      ? vehicleIds.filter((item) => item !== id)
      : [...vehicleIds.slice(-2), id];
    persist(next);
  };

  const clearCompare = () => persist([]);

  const value = useMemo(
    () => ({ vehicleIds, toggleCompare, clearCompare }),
    [vehicleIds],
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  return useContext(CompareContext);
}
