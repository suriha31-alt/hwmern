import React, { useState, useEffect } from "react";
import "./Carousel.css";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600",
    title: "Discover Beautiful Beaches",
    description: "Experience the beauty of crystal-clear waters.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600",
    title: "Explore the Mountains",
    description: "Find peace in the heart of nature.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=1600",
    title: "Explore Amazing Cities",
    description: "Discover new cultures and unforgettable places.",
  },
];

function Carousel() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="carousel">
      <img
        src={slides[current].image}
        alt={slides[current].title}
        className="carousel-image"
      />

      <div className="carousel-overlay">
        <h1>{slides[current].title}</h1>

        <p>{slides[current].description}</p>

        <button>Explore Now</button>
      </div>

      <button className="prev" onClick={prevSlide}>
        &#10094;
      </button>

      <button className="next" onClick={nextSlide}>
        &#10095;
      </button>

      <div className="dots">
        {slides.map((slide, index) => (
          <span
            key={index}
            className={current === index ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>
    </div>
  );
}

export default Carousel;
