import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-page animate-fade-in container py-4">
      <div className="text-center mb-4">
        <h1 className="gold-text section-title">About Royal Doors</h1>
        <p className="subtitle">Craftsmanship meets elegance.</p>
      </div>

      <div className="about-content glass-panel mt-4">
        <div className="about-text">
          <h2 className="gold-text mb-4">Our Legacy</h2>
          <p className="text-secondary mb-4">
            Founded with a vision to redefine home aesthetics, Royal Doors has been the premier choice for luxury, durability, and bespoke design. 
            We source only the finest materials globally, ensuring that every door is not just a point of entry, but a masterpiece.
          </p>
          <p className="text-secondary">
            Our expert artisans meticulously handcraft each detail. Whether you are looking for timeless classic wood, modern minimalist glass, or secure iron structures, our catalog offers unparalleled variety and quality.
          </p>
        </div>
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1919&auto=format&fit=crop" alt="Luxury Interior" />
        </div>
      </div>
    </div>
  );
}

export default About;
