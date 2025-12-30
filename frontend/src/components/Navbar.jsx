import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Close mobile menu when route changes
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <h1>Party Comfort</h1>
            <p>Event Planner</p>
          </Link>

          <div className="navbar-phones">
            <a href="tel:+9199911755552" className="navbar-phone">
              <span className="phone-icon">📞</span>
              <span className="phone-number">+91 99911 755552</span>
            </a>
            <a href="tel:+919211383946" className="navbar-phone">
              <span className="phone-icon">📞</span>
              <span className="phone-number">+91 92113 83946</span>
            </a>
          </div>

          <button className={`navbar-toggle ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`navbar-menu ${isOpen ? 'active' : ''}`}>
            <li><Link to="/" className={location.pathname === '/' ? 'active' : ''} onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/products" className={location.pathname === '/products' ? 'active' : ''} onClick={() => setIsOpen(false)}>Products</Link></li>
            <li><Link to="/workers" className={location.pathname === '/workers' ? 'active' : ''} onClick={() => setIsOpen(false)}>Labor Services</Link></li>
            <li><Link to="/pricing" className={location.pathname === '/pricing' ? 'active' : ''} onClick={() => setIsOpen(false)}>Pricing</Link></li>
            <li><Link to="/about" className={location.pathname === '/about' ? 'active' : ''} onClick={() => setIsOpen(false)}>About</Link></li>
            <li><Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''} onClick={() => setIsOpen(false)}>Contact</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;