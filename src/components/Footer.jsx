import { Link } from 'react-router-dom';
import { FaInstagram, FaTiktok } from 'react-icons/fa6';
import './footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <Link to="/">
          <img src="/main-logo.png" alt="Cardozo Enchilados, home" />
        </Link>
      </div>
      <ul className="footer-links">
        <li><Link to="/candies">Our Candy</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/contact">Contact Us</Link></li>
      </ul>
      <div className="social-icons">
        <a href="https://www.tiktok.com/@cardozo.enchilados" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
          <FaTiktok size="20px" />
        </a>
        <a href="https://www.instagram.com/cardozo.enchilados" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <FaInstagram size="20px" />
        </a>
      </div>
      <div className="footer-info">
        <p>&copy; {new Date().getFullYear()} Cardozo Enchilados. All rights reserved.</p>
      </div>
    </footer>
  );
}
