import { Link } from "react-router-dom";
import "./NotFoundPage.css";

export function NotFoundPage() {
  return (
    <div className="notfound">
      <h1 className="notfound-title">404</h1>
      <p className="notfound-text">Page introuvable</p>

      <Link to="/" className="notfound-link">
        Retour à l'accueil
      </Link>
    </div>
  );
}