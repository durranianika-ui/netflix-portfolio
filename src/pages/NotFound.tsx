import { Link } from "react-router-dom";
import "./Pages.css";

export default function NotFound() {
  return (
    <div className="page notfound">
      <p className="page__eyebrow">Error 404</p>
      <h1 className="page__title">Lost your connection</h1>
      <p className="page__lede">
        This title isn&apos;t in the catalogue. Let&apos;s get you back to browsing.
      </p>
      <div className="notfound__actions">
        <Link className="btn btn--primary" to="/browse">
          Back to profiles
        </Link>
        <Link className="btn btn--outline" to="/projects">
          View case studies
        </Link>
      </div>
    </div>
  );
}
