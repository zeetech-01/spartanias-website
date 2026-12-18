
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="spartanias-footer">
      <div className="footer-container">

        {/* Company Info */}
        <div className="footer-column footer-brand">
          <Link to="/" className="footer-logo">
            SPARTANIAS
          </Link>

          <p className="footer-description">
            Delivering innovative engineering solutions through
            technical excellence, quality workmanship and a
            commitment to building reliable infrastructure.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>

            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>

            <a href="#" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>

            <a href="#" aria-label="Twitter">
              <FaTwitter />
            </a>
          </div>
        </div>

        {/* Explore */}
        <div className="footer-column">
          <h3>Explore</h3>

          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/services">Our Services</Link></li>
            <li><Link to="/projects">Our Projects</Link></li>
          </ul>
        </div>

        {/* Useful Links */}
        <div className="footer-column">
          <h3>Useful Links</h3>

          <ul className="footer-links">
            <li><Link to="/services">Engineering Services</Link></li>
            <li><Link to="/projects">Project Portfolio</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/contact">Request a Quote</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-column footer-contact">
          <h3>Reach Out</h3>

          <div className="footer-contact-item">
            <FaPhoneAlt />
            <a href="tel:+2348029189814">
              +234 802 918 9814
            </a>
          </div>

          <div className="footer-contact-item">
            <FaEnvelope />
            <a href="mailto:info@spartanias.com">
              Contact Us
            </a>
          </div>

          <div className="footer-contact-item">
            <FaMapMarkerAlt />
            <span>Nigeria</span>
          </div>
        </div>

      </div>

      {/* Animated Divider */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>
            © {new Date().getFullYear()} Spartanias Technical
            Engineering Company Limited. All Rights Reserved.
          </p>

          <p className="footer-bottom-tagline">
            Engineering Excellence.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
