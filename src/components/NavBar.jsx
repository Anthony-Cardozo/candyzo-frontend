import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiMail, FiMenu, FiX } from 'react-icons/fi';
import './navbar.css';

const LINKS = [
  ['/', 'Home'],
  ['/candies', 'Our Candy'],
  ['/about', 'About'],
  ['/contact', 'Contact'],
];

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showNav, setShowNav] = useState(true);
  const lastScrollY = useRef(0);
  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    // Show near the top and when scrolling up; hide when scrolling down.
    const handleScroll = () => {
      setShowNav(window.scrollY <= 50 || window.scrollY <= lastScrollY.current);
      lastScrollY.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`navbar ${showNav ? 'navbar-show' : 'navbar-hide'}`}>
        <div className="navbar-container">
          <button
            type="button"
            className="mobile-menu-icon"
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(true)}
          >
            <FiMenu size={24} />
          </button>
          <div className="logo-container">
            <Link to="/">
              <img className="navbar-logo" src="/main-logo.png" alt="Cardozo Enchilados, home" />
            </Link>
          </div>
          <Link to="/contact" className="contact-icon" aria-label="Contact us">
            <FiMail size={24} />
          </Link>
        </div>
      </nav>

      <div className={`side-drawer ${isMenuOpen ? 'open' : ''}`} inert={!isMenuOpen}>
        <div className="drawer-header">
          <button type="button" className="close-icon" aria-label="Close menu" onClick={closeMenu}>
            <FiX size={24} />
          </button>
        </div>
        <ul className="drawer-menu">
          {LINKS.map(([to, label]) => (
            <li key={to}>
              <Link to={to} onClick={closeMenu}>{label}</Link>
            </li>
          ))}
        </ul>
      </div>
      {isMenuOpen && <div className="backdrop" onClick={closeMenu} />}
    </>
  );
}
