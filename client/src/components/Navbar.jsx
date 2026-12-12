import { Link } from 'react-router-dom';
import { Printer, Menu, Phone } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <div className="brand-icon">
          <Printer size={25} />
        </div>
        <span>Smart<span className="brand-highlight">Xerox</span></span>
      </Link>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#services">Services</a>
        <a href="#how-it-works">How It Works</a>
      </div>

      <a href="#contact" className="nav-contact">
        <Phone size={16} />
        Contact Us
      </a>
    </nav>
  );
}