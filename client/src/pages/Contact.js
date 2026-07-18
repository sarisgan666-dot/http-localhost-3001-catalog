import React, { useState } from "react";
import { contactAPI } from "../api";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await contactAPI.send(formData);
      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <div className="contact-page animate-fade-in container py-4">
      <div className="text-center mb-4">
        <h1 className="gold-text section-title">Contact Us</h1>
        <p className="subtitle">Reach out to our Royal Doors consultants.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info glass-panel">
          <h2 className="gold-text mb-4">Get in Touch</h2>
          <p className="text-secondary mb-4">We are here to assist you with any inquiries about our premium collections.</p>
          
          <div className="info-item">
            <h4 className="gold-text">📍 Address</h4>
            <p>123 Royal Avenue, Tashkent, Uzbekistan</p>
          </div>
          <div className="info-item">
            <h4 className="gold-text">📞 Phone</h4>
            <p>+998 90 123 45 67</p>
          </div>
          <div className="info-item">
            <h4 className="gold-text">✉️ Email</h4>
            <p>info@royaldoors.uz</p>
          </div>
        </div>

        <div className="contact-form glass-panel">
          <h2 className="gold-text mb-4">Send a Message</h2>
          {status === "success" && <div className="status-message success mb-4">Message sent successfully!</div>}
          {status === "error" && <div className="status-message error mb-4">Failed to send message.</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="4" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} required />
            </div>
            <button type="submit" className="btn-primary w-100">Submit Inquiry</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
