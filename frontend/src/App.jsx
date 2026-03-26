import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import CompareDrawer from "./components/CompareDrawer";
import AppRouter from "./router";

function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <AppRouter />
      <CompareDrawer />
    </>
  );
}
