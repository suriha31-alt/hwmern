import React from "react";
import "./Destinations.css";

const places = [
  {
    id: 1,
    name: "Bali",
    country: "Indonesia",
    price: "₹25,000",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800",
  },
  {
    id: 2,
    name: "Switzerland",
    country: "Europe",
    price: "₹65,000",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800",
  },
  {
    id: 3,
    name: "Paris",
    country: "France",
    price: "₹55,000",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
  },
];

function Destinations() {
  return (
    <section className="destinations">
      <div className="destination-heading">
        <h2>Popular Destinations</h2>
        <p>Explore the world's most beautiful places</p>
      </div>

      <div className="destination-container">
        {places.map((place) => (
          <div className="destination-card" key={place.id}>
            <img src={place.image} alt={place.name} />

            <div className="destination-info">
              <h3>{place.name}</h3>

              <p>{place.country}</p>

              <div className="destination-bottom">
                <h4>{place.price}</h4>

                <button>Explore</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Destinations;
