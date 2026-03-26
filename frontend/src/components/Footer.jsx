import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="eyebrow">Time 2 Drive</p>
          <h3>Luxury performance, curated with concierge-level precision.</h3>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <Link to="/inventory">Inventory</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <p className="footer-label">Client Services</p>
          <p>Private appointments</p>
          <p>Worldwide sourcing</p>
          <p>Tailored finance support</p>
        </div>
        <div>
          <p className="footer-label">Visit</p>
          <p>980 Brickell Avenue</p>
          <p>Miami, FL 33131</p>
          <p>concierge@time2drive.com</p>
        </div>
      </div>
    </footer>
  );
}
