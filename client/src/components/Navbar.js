import React, { useState, useContext } from "react";
import { Link, useLocation } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { LanguageContext } from "../context/LanguageContext";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { cart } = useContext(CartContext);
  const { language, setLanguage, t } = useContext(LanguageContext);
  
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const toggleMenu = () => setIsOpen(!isOpen);

  const isActive = (path) => {
    return location.pathname === path ? "active" : "";
  };

  return (
    <nav className="navbar">
      <div className="navbar-container container">
        <Link to="/" className="navbar-logo" onClick={() => setIsOpen(false)}>
          <span className="logo-icon">🚪</span> Royal Doors
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          <i className={isOpen ? "fas fa-times" : "fas fa-bars"}></i>
        </div>

        <ul className={isOpen ? "nav-menu active" : "nav-menu"}>
          <li className="nav-item">
            <Link to="/" className={`nav-links ${isActive('/')}`} onClick={toggleMenu}>
              {t("nav_home")}
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/catalog" className={`nav-links ${isActive('/catalog')}`} onClick={toggleMenu}>
              {t("nav_catalog")}
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/checkout" className={`nav-links cart-link ${isActive('/checkout')}`} onClick={toggleMenu}>
              🛒 {t("nav_cart")} {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/admin" className={`nav-links btn-outline`} style={{padding: '0.4rem 1rem'}} onClick={toggleMenu}>
              {t("nav_admin")}
            </Link>
          </li>
          <li className="nav-item lang-switcher">
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="lang-select"
            >
              <option value="uz">UZ</option>
              <option value="ru">RU</option>
              <option value="en">EN</option>
            </select>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
