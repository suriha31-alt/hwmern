function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Build Your Future With Technology</h1>

        <p>
          Discover innovative digital solutions and transform your ideas into
          reality. Explore the world of modern technology with TechNova.
        </p>

        <button>Explore More</button>
        <button className="secondary-btn">Learn More</button>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
          alt="Technology workspace"
        />
      </div>
    </section>
  );
}

export default HeroSection;
