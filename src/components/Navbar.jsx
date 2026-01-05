import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <Link to="/" onClick={closeMenu}>
            <span>N</span>exora
          </Link>
        </div>

        {/* Hamburger */}
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Menu */}
        <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <li className="nav-item">
            <Link to="/home" className="nav-link" onClick={closeMenu}>
              Home
              <span className="link-glow"></span>
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/about" className="nav-link" onClick={closeMenu}>
              About
              <span className="link-glow"></span>
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/events" className="nav-link" onClick={closeMenu}>
              Events
              <span className="link-glow"></span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
