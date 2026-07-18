import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { orderAPI } from "../api";
import { CartContext } from "../context/CartContext";
import { LanguageContext } from "../context/LanguageContext";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const { cart, getCartTotal, clearCart, removeFromCart } = useContext(CartContext);
  const { t } = useContext(LanguageContext);
  
  const [formData, setFormData] = useState({
    customerName: "",
    phone: "",
    address: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      setStatus({ type: "error", message: "Your cart is empty." });
      return;
    }

    setLoading(true);
    try {
      const items = cart.map(item => ({
        product: item._id,
        quantity: item.quantity,
        customDimensions: item.dimensions
      }));

      await orderAPI.create({
        customerName: formData.customerName,
        phone: formData.phone,
        address: formData.address,
        items,
        totalAmount: getCartTotal()
      });
      
      setStatus({ type: "success", message: t("success_order") });
      clearCart();
      setFormData({ customerName: "", phone: "", address: "" });
    } catch (error) {
      setStatus({ type: "error", message: t("error_order") });
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0 && status.type !== "success") {
    return (
      <div className="checkout-page animate-fade-in container py-4 text-center">
        <h1 className="gold-text mb-4">{t("cart_empty")}</h1>
        <p className="mb-4 text-secondary">{t("cart_empty_sub")}</p>
        <button onClick={() => navigate("/catalog")} className="btn-primary">{t("nav_catalog")}</button>
      </div>
    );
  }

  return (
    <div className="checkout-page animate-fade-in container py-4">
      <div className="text-center mb-4">
        <h1 className="gold-text">{t("checkout_title")}</h1>
        <p className="subtitle">{t("checkout_subtitle")}</p>
      </div>

      <div className="checkout-grid">
        <div className="order-summary glass-panel">
          <h2 className="gold-text mb-4">🛒 {t("your_cart")}</h2>
          
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item._id} className="cart-item">
                {item.image && <img src={item.image.startsWith('http') ? item.image : `http://localhost:5000${item.image}`} alt={item.name} className="cart-item-img" />}
                <div className="cart-item-details">
                  <h4 className="gold-text m-0">{item.name}</h4>
                  <p className="text-sm text-secondary m-0">{item.dimensions}</p>
                  <p className="m-0 mt-2">
                    {item.price.toLocaleString()} UZS <span className="gold-text">x {item.quantity}</span>
                  </p>
                </div>
                <button onClick={() => removeFromCart(item._id)} className="btn-outline btn-sm remove-btn">
                  <i className="fas fa-trash"></i> X
                </button>
              </div>
            ))}
          </div>

          <hr className="divider mt-4" />
          <div className="total-row mt-4">
            <span className="text-secondary">{t("total_amount")}:</span>
            <span className="gold-text total-price">{getCartTotal().toLocaleString()} UZS</span>
          </div>
        </div>

        <div className="checkout-form-container glass-panel">
          <h2 className="gold-text mb-4">{t("billing_details")}</h2>
          <p className="text-secondary mb-4">{t("billing_desc")}</p>
          
          {status.message && <div className={`status-message ${status.type} mb-4`}>{status.message}</div>}
          
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-group">
              <label>{t("form_name")}</label>
              <input type="text" name="customerName" value={formData.customerName} onChange={handleChange} required placeholder="John Doe" />
            </div>
            <div className="form-group">
              <label>{t("form_phone")}</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+998 90 123 45 67" />
            </div>
            <div className="form-group">
              <label>{t("form_address")}</label>
              <textarea name="address" rows="3" value={formData.address} onChange={handleChange} required placeholder="Enter full address" />
            </div>

            <button type="submit" className="btn-primary w-100 mt-4 checkout-btn" disabled={loading || cart.length === 0}>
              {loading ? t("btn_processing") : t("btn_confirm")}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
