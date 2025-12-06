import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/navbar.css';


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const linkClass = ({ isActive }) =>
    isActive ? 'nav-link active-link' : 'nav-link';

  return (
    <header className="navbar">
      <div className="logo">
        <NavLink
          to="/"
          className="logo-link"
          onClick={closeMenu}
        >
          Josephs Associate
        </NavLink>
      </div>

      {/* Hamburger button for mobile */}
      <button
        className={`menu-btn ${menuOpen ? 'menu-open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>

      {/* Navigation links */}
      <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
        <NavLink to="/" className={linkClass} onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/services" className={linkClass} onClick={closeMenu}>
          Services
        </NavLink>
        <NavLink to="/about" className={linkClass} onClick={closeMenu}>
          About
        </NavLink>
        <NavLink to="/blog" className={linkClass} onClick={closeMenu}>
          Blog
        </NavLink>
        <NavLink to="/contact" className={linkClass} onClick={closeMenu}>
          Contact
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
