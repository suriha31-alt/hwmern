import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-about">
          <h2>TravelX</h2>
          <p>
            Discover beautiful destinations and create unforgettable memories
            with us.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: travelx@gmail.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Location: India</p>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <p>Instagram</p>
          <p>Facebook</p>
          <p>LinkedIn</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 TravelX. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
