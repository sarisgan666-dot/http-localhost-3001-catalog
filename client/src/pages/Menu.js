import React, { useState, useEffect } from "react";
import { menuAPI } from "../api";
import "./Menu.css";

function Menu() {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const response = await menuAPI.getAll();
        setMenuItems(response.data);
      } catch (error) {
        console.error("Failed to fetch menu items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenus();
  }, []);

  const categories = ["All", ...new Set(menuItems.map((item) => item.category))];

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="menu-page animate-fade-in">
      <div className="menu-header">
        <div className="menu-header-overlay"></div>
        <div className="container relative z-10">
          <span className="section-subtitle gold-text text-center">Taste Perfection</span>
          <h1 className="text-center">Our Menu</h1>
        </div>
      </div>

      <div className="container menu-content">
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? "active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-state">Curating the menu...</div>
        ) : (
          <div className="menu-grid">
            {filteredItems.map((item) => (
              <div key={item._id} className="menu-card glass-panel">
                {item.image && (
                  <div className="menu-card-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                )}
                <div className="menu-card-content">
                  <div className="menu-card-header">
                    <h3>{item.name}</h3>
                    <span className="menu-price">${item.price}</span>
                  </div>
                  <p className="menu-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Menu;
