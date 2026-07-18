import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../context/LanguageContext";
import "./Footer.css";

function Footer() {
  const { t } = useContext(LanguageContext);

  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Link to="/" className="footer-logo gold-text">
            <span className="logo-icon">🚪</span> Royal Doors
          </Link>
          <p className="footer-slogan text-secondary mt-4">
            {t("hero_subtitle") || "Premium Elegance for Your Home. Discover our exclusive collection of meticulously designed Royal Doors."}
          </p>
          <div className="social-links mt-4">
            <a href="#!" className="social-icon"><i className="fab fa-instagram"></i></a>
            <a href="#!" className="social-icon"><i className="fab fa-telegram"></i></a>
            <a href="#!" className="social-icon"><i className="fab fa-facebook-f"></i></a>
          </div>
        </div>

        <div className="footer-links-group">
          <h4 className="gold-text">Explore</h4>
          <ul className="footer-links">
            <li><Link to="/">{t("nav_home")}</Link></li>
            <li><Link to="/catalog">{t("nav_catalog")}</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4 className="gold-text">Contact Us</h4>
          <ul className="contact-info-list text-secondary">
            <li><i className="fas fa-map-marker-alt"></i> 123 Royal Avenue, Tashkent, Uzbekistan</li>
            <li><i className="fas fa-phone-alt"></i> +998 90 123 45 67</li>
            <li><i className="fas fa-envelope"></i> info@royaldoors.uz</li>
          </ul>
        </div>

        <div className="footer-hours">
          <h4 className="gold-text">Opening Hours</h4>
          <ul className="hours-list text-secondary">
            <li>Mon - Fri: 9:00 AM - 6:00 PM</li>
            <li>Saturday: 10:00 AM - 4:00 PM</li>
            <li>Sunday: Closed</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p className="text-secondary">&copy; {new Date().getFullYear()} Royal Doors. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
