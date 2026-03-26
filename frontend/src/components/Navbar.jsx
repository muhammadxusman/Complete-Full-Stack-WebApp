import { Heart, LayoutDashboard, Menu, Scale, UserCircle2, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useCompare } from "../context/CompareContext";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Inventory", to: "/inventory" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, isAdmin, logout } = useAuth();
  const { vehicleIds } = useCompare();

  return (
    <header className="nav-wrapper">
      <div className="nav-shell">
        <Link to="/" className="brand-mark">
          <span className="brand-kicker">Luxury Mobility</span>
          <span className="brand-name">Time 2 Drive</span>
        </Link>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
          {isAuthenticated ? (
            <>
              <NavLink to="/dashboard" onClick={() => setOpen(false)}>
                Dashboard
              </NavLink>
              {isAdmin && (
                <NavLink to="/admin" onClick={() => setOpen(false)}>
                  Admin
                </NavLink>
              )}
              <button type="button" className="ghost-button" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" onClick={() => setOpen(false)}>
              Login
            </NavLink>
          )}
        </nav>

        <div className="nav-actions">
          <Link to="/dashboard" className="icon-button" aria-label="Dashboard">
            <LayoutDashboard size={18} />
          </Link>
          <Link to="/dashboard" className="icon-button" aria-label="Favorites">
            <Heart size={18} />
          </Link>
          <button type="button" className="icon-button compare-chip" aria-label="Compare">
            <Scale size={18} />
            <span>{vehicleIds.length}</span>
          </button>
          <Link to={isAuthenticated ? "/dashboard" : "/login"} className="button button-small">
            <UserCircle2 size={18} />
            {isAuthenticated ? "Account" : "Sign In"}
          </Link>
          <button className="menu-toggle" type="button" onClick={() => setOpen((prev) => !prev)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
