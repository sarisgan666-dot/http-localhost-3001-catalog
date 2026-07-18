import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { productAPI } from "../api";
import { CartContext } from "../context/CartContext";
import { LanguageContext } from "../context/LanguageContext";
import "./Home.css";

function Home() {
  const [featuredDoors, setFeaturedDoors] = useState([]);
  const { addToCart } = useContext(CartContext);
  const { t } = useContext(LanguageContext);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await productAPI.getAll();
        setFeaturedDoors(response.data.slice(0, 3));
      } catch (error) {
        console.error("Failed to fetch doors:", error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <div className="home-page animate-fade-in">
      <section className="hero">
        <div className="hero-content">
          <h1 className="gold-text hero-title">{t("hero_title")}</h1>
          <p className="hero-subtitle">{t("hero_subtitle")}</p>
          <div className="hero-buttons">
            <Link to="/catalog" className="btn-primary">{t("btn_catalog")}</Link>
          </div>
        </div>
      </section>

      <section className="featured container py-4">
        <h2 className="text-center gold-text section-title mb-4">{t("featured_title")}</h2>
        <div className="featured-grid">
          {featuredDoors.length > 0 ? (
            featuredDoors.map((door) => (
              <div key={door._id} className="door-card glass-panel premium-card">
                <div className="door-image-wrapper">
                  <img src={door.image?.startsWith('http') ? door.image : `http://localhost:5000${door.image}`} alt={door.name} />
                </div>
                <div className="door-info">
                  <h3 className="door-name">{door.name}</h3>
                  <p className="description">{door.description}</p>
                  <div className="price-row mt-4">
                    <div className="price-col">
                      <span className="price gold-text">{(door.price || 0).toLocaleString()}</span>
                      <span className="currency gold-text">UZS</span>
                    </div>
                    <button onClick={() => addToCart(door)} className="btn-primary btn-sm add-to-cart-btn">
                      {t("btn_add_cart")}
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center">{t("loading")}</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
