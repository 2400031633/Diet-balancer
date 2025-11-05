import React from "react";
import "../styles.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <div className="hero">
        <div className="hero-overlay">
          <h1 className="hero-title">Welcome to Diet Balance 🍎</h1>
          <p className="hero-text">
            Analyze your diet, detect nutrient deficiencies, and get healthy
            meal recommendations personalized for children and adolescents.
          </p>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="feature-section">
        <div className="feature-card">
          <img
            src="https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=800&q=80"
            alt="Healthy Diet"
          />
          <h3>Track Your Nutrition</h3>
          <p>
            Monitor what you eat and make sure your meals are rich in essential
            vitamins and nutrients.
          </p>
        </div>

        <div className="feature-card">
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80"
            alt="Meal Plan"
          />
          <h3>Personalized Meal Plans</h3>
          <p>
            Get tailored diet plans based on your age, lifestyle, and health
            goals.
          </p>
        </div>

        <div className="feature-card">
          <img
            src="https://images.unsplash.com/photo-1543353071-873f17a7a088?auto=format&fit=crop&w=800&q=80"
            alt="Health"
          />
          <h3>Stay Healthy</h3>
          <p>
            Receive balanced nutrition suggestions for better immunity and
            energy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
