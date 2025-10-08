

import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h2 className="logo">🎓 Student Portfolio</h2>
      <div className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
        <Link to="/login" className={location.pathname === "/login" ? "active" : ""}>Login</Link>
      </div>
    </nav>
  );
}