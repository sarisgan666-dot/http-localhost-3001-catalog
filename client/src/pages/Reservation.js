import React, { useState, useEffect, useContext } from "react";
import { reservationAPI, settingsAPI, menuAPI } from "../api";
import { AuthContext } from "../context/AuthContext";
import "./Reservation.css";

function Reservation() {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    date: "",
    time: "",
    durationHours: 1,
    guests: 2,
    tableType: "table",
    specialRequests: "",
  });
  
  const [settings, setSettings] = useState({ tableHourlyRate: 50000, cabinHourlyRate: 100000 });
  const [menus, setMenus] = useState([]);
  const [preOrders, setPreOrders] = useState([]);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [settingsRes, menusRes] = await Promise.all([
          settingsAPI.get(),
          menuAPI.getAll()
        ]);
        setSettings(settingsRes.data);
        setMenus(menusRes.data);
      } catch (err) {
        console.error("Failed to load settings or menus", err);
      }
    };
    fetchInitialData();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddPreOrder = (menuItem) => {
    const existing = preOrders.find(p => p.menuItem._id === menuItem._id);
    if (existing) {
      setPreOrders(preOrders.map(p => 
        p.menuItem._id === menuItem._id ? { ...p, quantity: p.quantity + 1 } : p
      ));
    } else {
      setPreOrders([...preOrders, { menuItem, quantity: 1 }]);
    }
  };

  const calculateCost = () => {
    const rate = formData.tableType === "cabin" ? settings.cabinHourlyRate : settings.tableHourlyRate;
    const duration = parseInt(formData.durationHours) || 1;
    const baseCost = rate * duration;
    
    const foodCost = preOrders.reduce((sum, item) => sum + (item.menuItem.price * item.quantity), 0);
    
    return { baseCost, foodCost, total: baseCost + foodCost };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const payload = {
        ...formData,
        userId: user?._id || null,
        preOrderedFood: preOrders.map(p => ({
          menuItem: p.menuItem._id,
          quantity: p.quantity
        }))
      };
      
      await reservationAPI.create(payload);
      setStatus({
        type: "success",
        message: "Your reservation request has been received. We will confirm shortly.",
      });
      setFormData({
        ...formData,
        date: "",
        time: "",
        durationHours: 1,
        guests: 2,
        specialRequests: "",
      });
      setPreOrders([]);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.response?.data?.message || "Failed to submit reservation. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const costs = calculateCost();

  return (
    <div className="reservation-page animate-fade-in">
      <div className="reservation-hero">
        <h1 className="gold-text">Book a Table or Cabin</h1>
        <p>Experience culinary excellence in our premium dining spaces</p>
      </div>

      <div className="container py-4 reservation-layout">
        <div className="reservation-form-container glass-panel">
          {status.message && (
            <div className={`status-message ${status.type}`}>
              {status.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="reservation-form">
            <h3 className="gold-text mb-4">Reservation Details</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label>Name</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} required min={new Date().toISOString().split('T')[0]} />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input type="time" name="time" value={formData.time} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Guests</label>
                <input type="number" name="guests" min="1" max="20" value={formData.guests} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Duration (Hours)</label>
                <input type="number" name="durationHours" min="1" max="10" value={formData.durationHours} onChange={handleChange} required />
              </div>
            </div>

            <div className="form-group">
              <label>Seating Preference</label>
              <select name="tableType" value={formData.tableType} onChange={handleChange}>
                <option value="table">Main Dining Table ({settings.tableHourlyRate.toLocaleString()} UZS/hr)</option>
                <option value="cabin">VIP Private Cabin ({settings.cabinHourlyRate.toLocaleString()} UZS/hr)</option>
              </select>
            </div>

            <div className="form-group">
              <label>Special Requests (Optional)</label>
              <textarea name="specialRequests" rows="3" value={formData.specialRequests} onChange={handleChange} placeholder="Any dietary restrictions or special occasions?" />
            </div>

            <div className="pricing-summary">
              <h4>Estimated Cost</h4>
              <div className="cost-row">
                <span>{formData.tableType === 'cabin' ? 'Cabin' : 'Table'} Booking ({formData.durationHours} hrs):</span>
                <span>{costs.baseCost.toLocaleString()} UZS</span>
              </div>
              {preOrders.length > 0 && (
                <div className="cost-row">
                  <span>Pre-ordered Food:</span>
                  <span>{costs.foodCost.toLocaleString()} UZS</span>
                </div>
              )}
              <div className="cost-row total-row gold-text">
                <strong>Total Estimated:</strong>
                <strong>{costs.total.toLocaleString()} UZS</strong>
              </div>
            </div>

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Processing..." : "Confirm Booking"}
            </button>
          </form>
        </div>

        <div className="pre-order-sidebar glass-panel">
          <h3 className="gold-text mb-4">Pre-order Food (Optional)</h3>
          <p className="text-secondary text-sm mb-4">Select items to have them ready when you arrive.</p>
          
          <div className="mini-menu-grid">
            {menus.map(m => (
              <div key={m._id} className="mini-menu-item" onClick={() => handleAddPreOrder(m)}>
                <span>{m.name}</span>
                <span className="gold-text">${m.price}</span>
              </div>
            ))}
          </div>

          {preOrders.length > 0 && (
            <div className="current-order mt-4">
              <h4 className="gold-text mb-2">Selected Items</h4>
              <div className="order-items-list">
                {preOrders.map((item, idx) => (
                  <div key={idx} className="order-item-row">
                    <span>{item.quantity}x {item.menuItem.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Reservation;
