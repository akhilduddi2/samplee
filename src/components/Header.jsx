import { NavLink, Link } from 'react-router-dom'

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-white border-bottom shadow-sm sticky-top" data-bs-theme="light">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          {/* Simple brand icon */}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="4" width="18" height="14" rx="2" ry="2" stroke="#0d6efd" strokeWidth="2"/>
            <path d="M3 10h18" stroke="#0d6efd" strokeWidth="2"/>
            <circle cx="8" cy="7" r="1" fill="#0d6efd"/>
            <circle cx="12" cy="7" r="1" fill="#0d6efd"/>
            <circle cx="16" cy="7" r="1" fill="#0d6efd"/>
          </svg>
          <span className="fw-semibold">Teachers App</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink end to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>About</NavLink>
            </li>
          </ul>

          <div className="d-flex gap-2 ms-lg-3 mt-2 mt-lg-0">
            <NavLink to="/login" className={({ isActive }) => `btn btn-outline-primary ${isActive ? 'active' : ''}`}>Login</NavLink>
            <NavLink to="/register" className={({ isActive }) => `btn btn-primary ${isActive ? 'active' : ''}`}>Register</NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}
