import React, { useState, useEffect, useContext } from "react";
import { productAPI } from "../api";
import { CartContext } from "../context/CartContext";
import { LanguageContext } from "../context/LanguageContext";
import "./Catalog.css";

function Catalog() {
  const [doors, setDoors] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const { addToCart } = useContext(CartContext);
  const { t } = useContext(LanguageContext);

  const categories = ["All", "MDF", "Wood", "Iron", "Glass"];

  useEffect(() => {
    const fetchDoors = async () => {
      try {
        const response = await productAPI.getAll();
        setDoors(response.data);
      } catch (error) {
        console.error("Failed to fetch doors:", error);
      }
    };
    fetchDoors();
  }, []);

  const filteredDoors = activeCategory === "All" 
    ? doors 
    : doors.filter(d => d.category === activeCategory);

  return (
    <div className="catalog-page animate-fade-in container py-4">
      <div className="catalog-header text-center mb-4">
        <h1 className="gold-text section-title">{t("catalog_title")}</h1>
        <p className="text-secondary subtitle">{t("catalog_subtitle")}</p>
      </div>

      <div className="category-filter">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`btn-outline category-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="catalog-grid">
        {filteredDoors.length > 0 ? (
          filteredDoors.map((door) => (
            <div key={door._id} className="door-card glass-panel premium-card">
              <div className="door-image-wrapper">
                <img src={door.image?.startsWith('http') ? door.image : `http://localhost:5000${door.image}`} alt={door.name} />
              </div>
              <div className="door-info">
                <h3 className="door-name">{door.name}</h3>
                <p className="door-category text-secondary">{door.category} | {door.dimensions}</p>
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
          <div className="text-center w-100 py-4">
            <p className="gold-text">{t("no_doors")}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Catalog;
