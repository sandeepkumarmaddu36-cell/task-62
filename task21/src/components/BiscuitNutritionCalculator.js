// components/BiscuitNutritionCalculator.js
import React, { useState, useEffect } from 'react';
import './BiscuitNutritionCalculator.css';

// New Component 1: Nutrition Progress Bar
const NutritionBar = ({ label, value, maxValue, unit, color }) => {
  const percentage = Math.min((value / maxValue) * 100, 100);
  
  return (
    <div className="nutrition-bar">
      <div className="bar-label">
        <span>{label}</span>
        <span className="bar-value">{value.toFixed(1)}{unit}</span>
      </div>
      <div className="bar-container">
        <div 
          className="bar-fill" 
          style={{ 
            width: `${percentage}%`,
            backgroundColor: color
          }}
        />
      </div>
    </div>
  );
};

// New Component 2: Biscuit Comparison Card
const BiscuitComparisonCard = ({ biscuit, isSelected, onSelect }) => {
  return (
    <div 
      className={`comparison-card ${isSelected ? 'selected' : ''}`}
      style={{ borderLeftColor: biscuit.color }}
      onClick={() => onSelect(biscuit.id)}
    >
      <div className="comparison-header">
        <span className="biscuit-icon" style={{ fontSize: '24px' }}>
          {biscuit.icon}
        </span>
        <h5>{biscuit.name}</h5>
      </div>
      <div className="comparison-stats">
        <div className="stat-item">
          <span className="stat-label">Calories</span>
          <span className="stat-value">{biscuit.calories}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Sugar</span>
          <span className="stat-value">{biscuit.sugar}g</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Protein</span>
          <span className="stat-value">{biscuit.protein}g</span>
        </div>
      </div>
    </div>
  );
};

// New Component 3: Daily Value Card
const DailyValueCard = ({ percentage, nutrient, icon }) => {
  const getBarColor = (percent) => {
    if (percent <= 20) return '#34c759';
    if (percent <= 40) return '#ff9500';
    if (percent <= 60) return '#ffcc00';
    return '#ff3b30';
  };

  return (
    <div className="daily-value-card">
      <div className="dv-icon">{icon}</div>
      <div className="dv-content">
        <h6>{nutrient}</h6>
        <div className="dv-bar-container">
          <div 
            className="dv-bar" 
            style={{ 
              width: `${Math.min(percentage, 100)}%`,
              backgroundColor: getBarColor(percentage)
            }}
          />
        </div>
        <span className="dv-percentage">{percentage}% of daily value</span>
      </div>
    </div>
  );
};

// Helper function for health messages
const getHealthMessage = (score) => {
  if (score >= 80) return { text: "Excellent Choice! 🎉", color: "#34c759" };
  if (score >= 60) return { text: "Good Choice! 👍", color: "#ff9500" };
  if (score >= 40) return { text: "Moderate Choice ⚠️", color: "#ffcc00" };
  return { text: "Enjoy in Moderation 🍃", color: "#ff3b30" };
};

// New Component 4: Health Score Gauge
const HealthScoreGauge = ({ score }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const { color } = getHealthMessage(score);

  return (
    <div className="health-gauge">
      <svg width="120" height="120">
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="#e0e0e0"
          strokeWidth="8"
        />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform="rotate(-90 60 60)"
        />
        <text
          x="60"
          y="60"
          textAnchor="middle"
          dy="0.3em"
          fontSize="24"
          fontWeight="bold"
        >
          {score}
        </text>
      </svg>
    </div>
  );
};

// New Component 5: Allergen Alert
const AllergenAlert = ({ allergens }) => {
  const allergenIcons = {
    'Gluten': '🌾',
    'Dairy': '🥛',
    'Eggs': '🥚',
    'Nuts': '🥜'
  };

  return (
    <div className="allergen-alert">
      <h6>⚠️ Allergen Alert</h6>
      <div className="allergen-tags">
        {allergens.map(allergen => (
          <span key={allergen} className="allergen-tag">
            {allergenIcons[allergen] || '⚠️'} {allergen}
          </span>
        ))}
      </div>
    </div>
  );
};

// Main Calculator Component
const BiscuitNutritionCalculator = () => {
  const [selectedBiscuit, setSelectedBiscuit] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [mealContext, setMealContext] = useState('snack');
  const [activityLevel, setActivityLevel] = useState('moderate');
  const [showComparison, setShowComparison] = useState(false);
  const [favoriteBiscuits, setFavoriteBiscuits] = useState([1]);
  const [showAllergenFilter, setShowAllergenFilter] = useState(false);
  const [allergenFilters, setAllergenFilters] = useState([]);

  const biscuits = [
    {
      id: 1,
      name: "Classic Butter Cookie",
      calories: 150,
      protein: 2,
      carbs: 18,
      sugar: 8,
      fat: 8,
      saturatedFat: 5,
      fiber: 1,
      sodium: 85,
      ingredients: ["Flour", "Butter", "Sugar", "Eggs", "Vanilla"],
      allergens: ["Gluten", "Dairy", "Eggs"],
      icon: "🍪",
      color: "#ffd9b3"
    },
    {
      id: 2,
      name: "Chocolate Chip Delight",
      calories: 180,
      protein: 2.5,
      carbs: 24,
      sugar: 14,
      fat: 9,
      saturatedFat: 5.5,
      fiber: 1.5,
      sodium: 120,
      ingredients: ["Flour", "Butter", "Chocolate Chips", "Brown Sugar", "Eggs"],
      allergens: ["Gluten", "Dairy", "Eggs"],
      icon: "🍫",
      color: "#8b4513"
    },
    {
      id: 3,
      name: "Gluten-Free Almond",
      calories: 170,
      protein: 4,
      carbs: 20,
      sugar: 7,
      fat: 9,
      saturatedFat: 2,
      fiber: 3,
      sodium: 75,
      ingredients: ["Almond Flour", "Butter", "Honey", "Eggs", "Almonds"],
      allergens: ["Nuts", "Dairy", "Eggs"],
      icon: "🌰",
      color: "#d2691e"
    },
    {
      id: 4,
      name: "Savory Cheese Cracker",
      calories: 140,
      protein: 4.5,
      carbs: 15,
      sugar: 1,
      fat: 7,
      saturatedFat: 4,
      fiber: 1,
      sodium: 180,
      ingredients: ["Flour", "Cheese", "Butter", "Herbs", "Salt"],
      allergens: ["Gluten", "Dairy"],
      icon: "🧀",
      color: "#f4a460"
    },
    {
      id: 5,
      name: "Vegan Oat & Date",
      calories: 150,
      protein: 3,
      carbs: 22,
      sugar: 12,
      fat: 6,
      saturatedFat: 1,
      fiber: 3.5,
      sodium: 60,
      ingredients: ["Oats", "Dates", "Coconut Oil", "Almonds", "Cinnamon"],
      allergens: ["Nuts"],
      icon: "🌱",
      color: "#8bc34a"
    },
    {
      id: 6,
      name: "Sugar Sprinkled Cookie",
      calories: 175,
      protein: 2,
      carbs: 26,
      sugar: 16,
      fat: 7,
      saturatedFat: 4.5,
      fiber: 0.5,
      sodium: 95,
      ingredients: ["Flour", "Butter", "Sugar", "Sprinkles", "Eggs"],
      allergens: ["Gluten", "Dairy", "Eggs"],
      icon: "🌈",
      color: "#e91e63"
    }
  ];

  const mealContexts = {
    snack: { calories: 200, description: "Light snack between meals" },
    dessert: { calories: 300, description: "After-meal treat" },
    breakfast: { calories: 400, description: "Morning meal" },
    lunch: { calories: 600, description: "Midday meal" },
    dinner: { calories: 800, description: "Evening meal" }
  };

  const activityLevels = {
    sedentary: { multiplier: 1.2, description: "Little or no exercise" },
    light: { multiplier: 1.375, description: "Light exercise 1-3 days/week" },
    moderate: { multiplier: 1.55, description: "Moderate exercise 3-5 days/week" },
    active: { multiplier: 1.725, description: "Hard exercise 6-7 days/week" },
    veryActive: { multiplier: 1.9, description: "Very hard exercise & physical job" }
  };

  const allergenOptions = ["Gluten", "Dairy", "Eggs", "Nuts"];

  const filteredBiscuits = biscuits.filter(biscuit => 
    allergenFilters.length === 0 || 
    !allergenFilters.some(allergen => biscuit.allergens.includes(allergen))
  );

  const calculateNutrition = () => {
    if (!selectedBiscuit) return null;

    const biscuit = biscuits.find(b => b.id === selectedBiscuit);
    const multiplier = quantity;

    return {
      calories: biscuit.calories * multiplier,
      protein: biscuit.protein * multiplier,
      carbs: biscuit.carbs * multiplier,
      sugar: biscuit.sugar * multiplier,
      fat: biscuit.fat * multiplier,
      saturatedFat: biscuit.saturatedFat * multiplier,
      fiber: biscuit.fiber * multiplier,
      sodium: biscuit.sodium * multiplier
    };
  };

  const calculateDailyPercentage = (nutrient, value) => {
    const dailyValues = {
      calories: 2000,
      protein: 50,
      carbs: 300,
      sugar: 50,
      fat: 65,
      saturatedFat: 20,
      fiber: 25,
      sodium: 2300
    };
    
    return Math.round((value / dailyValues[nutrient]) * 100);
  };

  const getHealthRating = () => {
    const nutrition = calculateNutrition();
    if (!nutrition) return 50;

    let score = 100;
    
    const sugarPercent = calculateDailyPercentage('sugar', nutrition.sugar);
    if (sugarPercent > 20) score -= 20;
    else if (sugarPercent > 10) score -= 10;

    const satFatPercent = calculateDailyPercentage('saturatedFat', nutrition.saturatedFat);
    if (satFatPercent > 25) score -= 20;
    else if (satFatPercent > 15) score -= 10;

    const fiberPercent = calculateDailyPercentage('fiber', nutrition.fiber);
    score += Math.min(fiberPercent * 2, 20);

    const proteinPercent = calculateDailyPercentage('protein', nutrition.protein);
    score += Math.min(proteinPercent, 10);

    return Math.max(0, Math.min(100, score));
  };

  const getHealthMessage = (score) => {
    if (score >= 80) return { text: "Excellent Choice! 🎉", color: "#34c759" };
    if (score >= 60) return { text: "Good Choice! 👍", color: "#ff9500" };
    if (score >= 40) return { text: "Moderate Choice ⚠️", color: "#ffcc00" };
    return { text: "Enjoy in Moderation 🍃", color: "#ff3b30" };
  };

  const getMealContextInfo = () => {
    const nutrition = calculateNutrition();
    if (!nutrition) return null;

    const mealCalories = mealContexts[mealContext].calories;
    const percentage = Math.round((nutrition.calories / mealCalories) * 100);
    
    return {
      percentage,
      message: percentage < 50 ? "Fits well within meal calorie budget" :
               percentage < 75 ? "Reasonable portion for this meal" :
               percentage < 100 ? "Large portion for this meal" :
               "Exceeds recommended meal calories",
      color: percentage < 50 ? "#34c759" :
             percentage < 75 ? "#ff9500" :
             percentage < 100 ? "#ffcc00" : "#ff3b30"
    };
  };

  const getExerciseEquivalence = () => {
    const nutrition = calculateNutrition();
    if (!nutrition) return null;

    const calories = nutrition.calories;
    const activity = activityLevels[activityLevel];
    const baseBurnRate = 100;
    
    const minutes = Math.round((calories / baseBurnRate) * 10);
    
    return {
      minutes,
      activity: activityLevel,
      description: `About ${minutes} minutes of ${activityLevel} activity to burn these calories`
    };
  };

  const toggleFavorite = (biscuitId) => {
    setFavoriteBiscuits(prev => 
      prev.includes(biscuitId) 
        ? prev.filter(id => id !== biscuitId)
        : [...prev, biscuitId]
    );
  };

  const toggleAllergenFilter = (allergen) => {
    setAllergenFilters(prev =>
      prev.includes(allergen)
        ? prev.filter(a => a !== allergen)
        : [...prev, allergen]
    );
  };

  const nutrition = calculateNutrition();
  const healthScore = getHealthRating();
  const healthMessage = healthScore ? getHealthMessage(healthScore) : null;
  const mealInfo = getMealContextInfo();
  const exerciseInfo = getExerciseEquivalence();
  const selectedBiscuitData = biscuits.find(b => b.id === selectedBiscuit);

  return (
    <div className="nutrition-calculator">
      <div className="calculator-header">
        <h2>🍪 Biscuit Nutrition Calculator</h2>
        <p className="subtitle">Calculate nutritional information and make informed choices</p>
      </div>

      <div className="calculator-content">
        <div className="calculator-sidebar">
          {/* New: Filter Section */}
          <div className="filter-section">
            <div className="filter-header" onClick={() => setShowAllergenFilter(!showAllergenFilter)}>
              <h4>🔍 Filter by Allergens</h4>
              <span className="filter-toggle">{showAllergenFilter ? '▲' : '▼'}</span>
            </div>
            {showAllergenFilter && (
              <div className="allergen-filters">
                {allergenOptions.map(allergen => (
                  <label key={allergen} className="filter-checkbox">
                    <input
                      type="checkbox"
                      checked={allergenFilters.includes(allergen)}
                      onChange={() => toggleAllergenFilter(allergen)}
                    />
                    <span className="filter-label">{allergen}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Biscuit Selection with Favorites */}
          <div className="biscuit-selector">
            <h4>🍪 Select Your Biscuit</h4>
            <div className="biscuit-options">
              {filteredBiscuits.map(biscuit => (
                <div key={biscuit.id} className="biscuit-option-wrapper">
                  <button
                    className={`biscuit-option ${selectedBiscuit === biscuit.id ? 'selected' : ''}`}
                    onClick={() => setSelectedBiscuit(biscuit.id)}
                    style={{
                      backgroundColor: biscuit.color + '20',
                      borderColor: biscuit.color
                    }}
                  >
                    <div className="biscuit-option-header">
                      <span className="biscuit-icon" style={{ fontSize: '24px' }}>
                        {biscuit.icon}
                      </span>
                      <span className="biscuit-name">{biscuit.name}</span>
                    </div>
                    <div className="biscuit-calories">
                      {biscuit.calories} cal
                    </div>
                  </button>
                  <button 
                    className={`favorite-btn ${favoriteBiscuits.includes(biscuit.id) ? 'favorited' : ''}`}
                    onClick={() => toggleFavorite(biscuit.id)}
                  >
                    {favoriteBiscuits.includes(biscuit.id) ? '❤️' : '🤍'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Quantity Control */}
          <div className="quantity-control">
            <h4>📊 Quantity</h4>
            <div className="quantity-selector">
              <button 
                className="quantity-btn"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                -
              </button>
              <div className="quantity-display">
                <span className="quantity-number">{quantity}</span>
                <span className="quantity-label">cookie{quantity !== 1 ? 's' : ''}</span>
              </div>
              <button 
                className="quantity-btn"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="calculator-main">
          {/* Selected Biscuit Info */}
          {selectedBiscuitData && (
            <div className="selected-biscuit-info" style={{ borderLeftColor: selectedBiscuitData.color }}>
              <div className="selected-biscuit-header">
                <div className="biscuit-title">
                  <span className="biscuit-icon-large">{selectedBiscuitData.icon}</span>
                  <h3>{selectedBiscuitData.name}</h3>
                  <span className="calories-badge">
                    {nutrition?.calories || 0} calories
                  </span>
                </div>
                {/* Health Score Gauge */}
                <HealthScoreGauge score={healthScore} />
              </div>

              {/* Health Message */}
              {healthMessage && (
                <div className="health-message" style={{ backgroundColor: healthMessage.color + '20' }}>
                  <span className="message-icon">💡</span>
                  <strong>{healthMessage.text}</strong>
                  <span> - Health Score: {healthScore}/100</span>
                </div>
              )}

              {/* Allergen Alert */}
              <AllergenAlert allergens={selectedBiscuitData.allergens} />

              {/* Nutrition Bars */}
              <div className="nutrition-bars-section">
                <h4>📈 Nutrition Breakdown</h4>
                {nutrition && (
                  <div className="nutrition-bars">
                    <NutritionBar 
                      label="Calories"
                      value={nutrition.calories}
                      maxValue={2000}
                      unit="cal"
                      color="#ff6b6b"
                    />
                    <NutritionBar 
                      label="Protein"
                      value={nutrition.protein}
                      maxValue={50}
                      unit="g"
                      color="#4ecdc4"
                    />
                    <NutritionBar 
                      label="Carbs"
                      value={nutrition.carbs}
                      maxValue={300}
                      unit="g"
                      color="#45b7d1"
                    />
                    <NutritionBar 
                      label="Sugar"
                      value={nutrition.sugar}
                      maxValue={50}
                      unit="g"
                      color="#96ceb4"
                    />
                    <NutritionBar 
                      label="Fat"
                      value={nutrition.fat}
                      maxValue={65}
                      unit="g"
                      color="#feca57"
                    />
                  </div>
                )}
              </div>

              {/* Daily Values Grid */}
              <div className="daily-values-grid">
                <h4>📅 Daily Value Percentage</h4>
                <div className="dv-grid">
                  {nutrition && Object.entries({
                    'Calories': calculateDailyPercentage('calories', nutrition.calories),
                    'Protein': calculateDailyPercentage('protein', nutrition.protein),
                    'Sugar': calculateDailyPercentage('sugar', nutrition.sugar),
                    'Fiber': calculateDailyPercentage('fiber', nutrition.fiber),
                    'Fat': calculateDailyPercentage('fat', nutrition.fat),
                    'Sodium': calculateDailyPercentage('sodium', nutrition.sodium)
                  }).map(([nutrient, percentage]) => (
                    <DailyValueCard 
                      key={nutrient}
                      nutrient={nutrient}
                      percentage={percentage}
                      icon={nutrient === 'Fiber' ? '🌾' : nutrient === 'Protein' ? '💪' : '📊'}
                    />
                  ))}
                </div>
              </div>

              {/* Context Settings */}
              <div className="context-settings">
                <div className="context-setting">
                  <h5>🍽️ Meal Context</h5>
                  <div className="meal-buttons">
                    {Object.entries(mealContexts).map(([key, value]) => (
                      <button
                        key={key}
                        className={`meal-btn ${mealContext === key ? 'active' : ''}`}
                        onClick={() => setMealContext(key)}
                      >
                        <span className="meal-icon">
                          {key === 'breakfast' ? '🌅' : 
                           key === 'lunch' ? '☀️' : 
                           key === 'dinner' ? '🌙' : 
                           key === 'dessert' ? '🍰' : '☕'}
                        </span>
                        {key}
                      </button>
                    ))}
                  </div>
                  {mealInfo && (
                    <div className="meal-info" style={{ color: mealInfo.color }}>
                      <strong>{mealInfo.percentage}%</strong> of {mealContext} calories - {mealInfo.message}
                    </div>
                  )}
                </div>

                <div className="context-setting">
                  <h5>🏃 Activity Level</h5>
                  <div className="activity-buttons">
                    {Object.entries(activityLevels).map(([key, value]) => (
                      <button
                        key={key}
                        className={`activity-btn ${activityLevel === key ? 'active' : ''}`}
                        onClick={() => setActivityLevel(key)}
                      >
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </button>
                    ))}
                  </div>
                  {exerciseInfo && (
                    <div className="exercise-info">
                      <span className="exercise-icon">⏱️</span>
                      <strong>{exerciseInfo.minutes} min</strong> of {activityLevel} activity needed
                    </div>
                  )}
                </div>
              </div>

              {/* Comparison Toggle */}
              <div className="comparison-toggle">
                <button 
                  className={`toggle-btn ${showComparison ? 'active' : ''}`}
                  onClick={() => setShowComparison(!showComparison)}
                >
                  {showComparison ? 'Hide Comparison' : 'Show Biscuit Comparison'}
                </button>
              </div>
            </div>
          )}

          {/* Comparison Section */}
          {showComparison && (
            <div className="comparison-section">
              <h4>📊 Compare Biscuits</h4>
              <div className="comparison-grid">
                {biscuits.map(biscuit => (
                  <BiscuitComparisonCard
                    key={biscuit.id}
                    biscuit={biscuit}
                    isSelected={selectedBiscuit === biscuit.id}
                    onSelect={setSelectedBiscuit}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Favorites Section */}
          {favoriteBiscuits.length > 0 && (
            <div className="favorites-section">
              <h4>❤️ Your Favorite Biscuits</h4>
              <div className="favorites-grid">
                {favoriteBiscuits.map(id => {
                  const biscuit = biscuits.find(b => b.id === id);
                  return biscuit ? (
                    <div key={biscuit.id} className="favorite-card">
                      <div className="favorite-header">
                        <span className="favorite-icon">{biscuit.icon}</span>
                        <span className="favorite-name">{biscuit.name}</span>
                        <button 
                          className="remove-favorite"
                          onClick={() => toggleFavorite(biscuit.id)}
                        >
                          ×
                        </button>
                      </div>
                      <div className="favorite-stats">
                        <div className="favorite-stat">
                          <span>Calories:</span>
                          <span>{biscuit.calories}</span>
                        </div>
                        <div className="favorite-stat">
                          <span>Protein:</span>
                          <span>{biscuit.protein}g</span>
                        </div>
                        <div className="favorite-stat">
                          <span>Sugar:</span>
                          <span>{biscuit.sugar}g</span>
                        </div>
                      </div>
                    </div>
                  ) : null;
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BiscuitNutritionCalculator;