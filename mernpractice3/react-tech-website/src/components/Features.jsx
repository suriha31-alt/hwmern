import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section className="features">
      <h2>Our Technology Services</h2>

      <div className="feature-container">
        <FeatureCard
          icon="💻"
          title="Web Development"
          description="Create modern and responsive websites."
        />

        <FeatureCard
          icon="🤖"
          title="Artificial Intelligence"
          description="Build intelligent AI-powered applications."
        />

        <FeatureCard
          icon="☁️"
          title="Cloud Computing"
          description="Manage applications using cloud technology."
        />
      </div>
    </section>
  );
}

export default Features;
