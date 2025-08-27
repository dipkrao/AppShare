import { Link, useLocation } from "react-router-dom";

export default function Navigation() {
  const location = useLocation();

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">📱</span>
          <span className="logo-text">AppShare</span>
        </Link>

        <div className="nav-links">
          <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
            Home
          </Link>
          <Link
            to="/upload"
            className={`nav-link ${isActive("/upload") ? "active" : ""}`}
          >
            Upload
          </Link>
        </div>

        <div className="nav-actions">
          <Link to="/upload" className="btn btn-primary btn-small">
            Upload Build
          </Link>
        </div>
      </div>
    </nav>
  );
}
