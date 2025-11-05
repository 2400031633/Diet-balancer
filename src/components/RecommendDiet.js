import React, { useState } from "react";
import "./Recommend.css";

// Import images
import oatmeal from "./images/oatmeal.jpg";
import peanutToast from "./images/peanut-toast.jpg";
import chickenRice from "./images/chicken-rice.jpg";
import salad from "./images/salad.jpg";
import smoothie from "./images/smoothie.jpg";
import stirfry from "./images/stirfry.jpg";
import fruitbowl from "./images/fruitbowl.jpg";
import fish from "./images/fish.jpg";
import yogurt from "./images/yogurt.jpg";

function Recommend() {
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [goal, setGoal] = useState("");
  const [isVegetarian, setIsVegetarian] = useState("");
  const [recommendation, setRecommendation] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    let rec = {};

    if (goal === "Bulking") {
      rec = {
        text: "Increase calorie intake with healthy carbs, nuts, and proteins.",
        foods: [
          { name: "Oatmeal with Fruits", image: oatmeal },
          { name: "Peanut Butter Toast", image: peanutToast },
          { name: "Grilled Chicken & Rice", image: chickenRice },
        ],
      };
    } else if (goal === "Weight Loss") {
      rec = {
        text: "Focus on high-fiber, low-fat meals and adequate hydration.",
        foods: [
          { name: "Salad Bowl", image: salad },
          { name: "Smoothie", image: smoothie },
          { name: "Vegetable Stir-Fry", image: stirfry },
        ],
      };
    } else if (goal === "Balanced Diet") {
      rec = {
        text: "Maintain balance with fruits, veggies, lean proteins, and water.",
        foods: [
          { name: "Mixed Fruit Bowl", image: fruitbowl },
          { name: "Grilled Fish with Veggies", image: fish },
          { name: "Greek Yogurt with Nuts", image: yogurt },
        ],
      };
    } else {
      rec = {
        text: "Please fill all fields to get a recommendation.",
        foods: [],
      };
    }

    setRecommendation(rec);
  };

  return (
    <div className="recommend-container">
      <div className="recommend-card">
        <h2>Get Your Personalized Diet Plan</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            required
          >
            <option value="">Select Goal</option>
            <option value="Bulking">Bulking</option>
            <option value="Weight Loss">Weight Loss</option>
            <option value="Balanced Diet">Balanced Diet</option>
          </select>

          <select
            value={isVegetarian}
            onChange={(e) => setIsVegetarian(e.target.value)}
            required
          >
            <option value="">Vegetarian?</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>

          <button type="submit">Get Recommendation</button>
        </form>

        {recommendation && (
          <div className="recommendation-result">
            <p>🍽 {recommendation.text}</p>
            <div className="food-gallery">
              {recommendation.foods.map((food, index) => (
                <div key={index} className="food-card">
                  <img src={food.image} alt={food.name} />
                  <p>{food.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Recommend;