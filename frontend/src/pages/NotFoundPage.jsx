import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="page-shell center-text">
      <h1>Page not found</h1>
      <p>The route you requested is not part of the showroom.</p>
      <Link to="/" className="button">Return home</Link>
    </main>
  );
}
