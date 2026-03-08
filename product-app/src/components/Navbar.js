import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <span className="logo-icon">🛍️</span>
          <span className="logo-text">ShopHub</span>
        </div>

        <div className={`nav-menu ${isOpen ? "active" : ""}`}>
          <a href="#home" className="nav-link">
            Home
          </a>
          <a href="#about" className="nav-link">
            About
          </a>
          <a href="#products" className="nav-link">
            Products
          </a>
          <a href="#services" className="nav-link">
            Services
          </a>
          <a href="#blog" className="nav-link">
            Blog
          </a>
          <a href="#faq" className="nav-link">
            FAQ
          </a>
          <a href="#contact" className="nav-link nav-link-btn">
            Contact
          </a>
        </div>

        <div className="hamburger" onClick={toggleMenu}>
          <span className={`bar ${isOpen ? "active" : ""}`}></span>
          <span className={`bar ${isOpen ? "active" : ""}`}></span>
          <span className={`bar ${isOpen ? "active" : ""}`}></span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
