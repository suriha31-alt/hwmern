import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [dropdown, setDropdown] = useState(false);

  return (
    <nav className="navbar">
      <h2 className="logo">TravelX</h2>

      <ul className="nav-links">
        <li>Home</li>

        <li
          className="dropdown"
          onMouseEnter={() => setDropdown(true)}
          onMouseLeave={() => setDropdown(false)}
        >
          Explore ▼
          {dropdown && (
            <div className="dropdown-menu">
              <p>Beach Destinations</p>
              <p>Mountain Destinations</p>
              <p>City Destinations</p>
            </div>
          )}
        </li>

        <li>Packages</li>
        <li>About</li>
        <li>Contact</li>
      </ul>

      <button className="nav-btn">Book Now</button>
    </nav>
  );
}

export default Navbar;
