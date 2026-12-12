
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Printer,
  Menu,
  X,
  Phone,
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="brand" onClick={closeMenu}>
          <div className="brand-icon">
            <Printer size={24} />
          </div>
          <span>
            Smart<span className="brand-highlight">Xerox</span>
          </span>
        </Link>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          <a href="/#home" onClick={closeMenu}>Home</a>
          <a href="/#services" onClick={closeMenu}>Services</a>
          <a href="/#how-it-works" onClick={closeMenu}>How It Works</a>

          <Link
            to="/admin-login"
            className="mobile-admin-link"
            onClick={closeMenu}
          >
            <ShieldCheck size={17} />
            Admin Login
          </Link>
        </div>

        <div className="nav-actions">
          <a href="/#contact" className="nav-contact">
            <Phone size={16} />
            Contact Us
          </a>

          <Link to="/admin-login" className="nav-admin">
            <ShieldCheck size={17} />
            Admin Login
            <ArrowRight size={15} />
          </Link>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>
    </nav>
  );
}
