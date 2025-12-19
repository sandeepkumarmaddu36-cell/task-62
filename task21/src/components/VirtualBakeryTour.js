// components/VirtualBakeryTour.js
import React, { useState } from 'react';

const VirtualBakeryTour = () => {
  const [currentStation, setCurrentStation] = useState(0);
  const [activeFeature, setActiveFeature] = useState(null);

  const bakeryStations = [
    {
      id: 1,
      name: "Ingredient Selection",
      description: "Where we choose premium ingredients",
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      features: [
        { id: 'organic', name: 'Organic Flour', description: 'Locally sourced organic wheat flour' },
        { id: 'butter', name: 'European Butter', description: 'Premium 82% butterfat butter' },
        { id: 'chocolate', name: 'Belgian Chocolate', description: 'Single-origin Belgian chocolate' },
        { id: 'spices', name: 'Fresh Spices', description: 'Freshly ground spices from around the world' }
      ]
    },
    {
      id: 2,
      name: "Mixing Room",
      description: "Where magic begins - mixing ingredients",
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      features: [
        { id: 'dough', name: 'Dough Preparation', description: 'Perfect consistency every time' },
        { id: 'machines', name: 'Specialized Mixers', description: 'Gentle mixing for perfect texture' },
        { id: 'temperature', name: 'Temperature Control', description: 'Precise temperature for best results' },
        { id: 'timing', name: 'Timing & Precision', description: 'Scientific approach to baking' }
      ]
    },
    {
      id: 3,
      name: "Baking Ovens",
      description: "Where biscuits get their perfect bake",
      image: "https://images.unsplash.com/photo-1587241321921-91a834d6d191?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      features: [
        { id: 'stone', name: 'Stone Ovens', description: 'Traditional stone ovens for even baking' },
        { id: 'temperature', name: 'Multi-zone Heating', description: 'Different temperatures for different biscuits' },
        { id: 'monitoring', name: 'Digital Monitoring', description: 'Precision temperature and timing' },
        { id: 'rotation', name: 'Auto-rotation', description: 'Even baking on all sides' }
      ]
    },
    {
      id: 4,
      name: "Quality Control",
      description: "Ensuring every biscuit meets our standards",
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      features: [
        { id: 'inspection', name: 'Visual Inspection', description: 'Every biscuit checked by our experts' },
        { id: 'tasting', name: 'Tasting Panel', description: 'Daily taste tests for consistency' },
        { id: 'packaging', name: 'Packaging', description: 'Eco-friendly, protective packaging' },
        { id: 'dispatch', name: 'Final Dispatch', description: 'Ready to be shipped to you' }
      ]
    }
  ];

  const handleFeatureClick = (feature) => {
    setActiveFeature(feature);
  };

  const closeFeature = () => {
    setActiveFeature(null);
  };

  return (
    <div className="virtual-tour">
      <div className="tour-header">
        <h2>🏭 Virtual Bakery Tour</h2>
        <p className="subtitle">Take a behind-the-scenes look at how our biscuits are made</p>
      </div>

      <div className="tour-stations">
        <div className="station-selector">
          {bakeryStations.map((station, index) => (
            <button
              key={station.id}
              className={`station-btn ${currentStation === index ? 'active' : ''}`}
              onClick={() => {
                setCurrentStation(index);
                setActiveFeature(null);
              }}
            >
              <span className="station-number">0{station.id}</span>
              <span className="station-name">{station.name}</span>
            </button>
          ))}
        </div>

        <div className="station-display">
          <div className="station-image">
            <img src={bakeryStations[currentStation].image} alt={bakeryStations[currentStation].name} />
            <div className="image-overlay">
              <h3>{bakeryStations[currentStation].name}</h3>
              <p>{bakeryStations[currentStation].description}</p>
            </div>
          </div>

          <div className="station-features">
            <h4>Explore This Station</h4>
            <div className="features-grid">
              {bakeryStations[currentStation].features.map(feature => (
                <button
                  key={feature.id}
                  className="feature-btn"
                  onClick={() => handleFeatureClick(feature)}
                >
                  <div className="feature-icon">🔍</div>
                  <div className="feature-name">{feature.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {activeFeature && (
        <div className="feature-modal">
          <div className="modal-content">
            <button className="modal-close" onClick={closeFeature}>×</button>
            <h3>{activeFeature.name}</h3>
            <p className="feature-description">{activeFeature.description}</p>
            
            {activeFeature.id === 'organic' && (
              <div className="feature-details">
                <h4>Why Organic Flour?</h4>
                <ul>
                  <li>No synthetic pesticides or fertilizers</li>
                  <li>Better flavor profile</li>
                  <li>Higher nutritional value</li>
                  <li>Supports sustainable farming</li>
                </ul>
              </div>
            )}
            
            {activeFeature.id === 'stone' && (
              <div className="feature-details">
                <h4>Benefits of Stone Ovens:</h4>
                <ul>
                  <li>Even heat distribution</li>
                  <li>Perfect crust development</li>
                  <li>Traditional baking method</li>
                  <li>Better moisture retention</li>
                </ul>
              </div>
            )}
            
            {activeFeature.id === 'inspection' && (
              <div className="feature-details">
                <h4>Our Quality Standards:</h4>
                <ul>
                  <li>Perfect color and texture</li>
                  <li>Consistent size and shape</li>
                  <li>No cracks or imperfections</li>
                  <li>Proper moisture content</li>
                </ul>
              </div>
            )}
            
            <div className="feature-fact">
              <span className="fact-icon">💡</span>
              <p>Did you know? This process ensures every biscuit meets our 100% satisfaction guarantee.</p>
            </div>
          </div>
        </div>
      )}

      <div className="tour-stats">
        <div className="stat-card">
          <div className="stat-icon">🏭</div>
          <div className="stat-number">4</div>
          <div className="stat-label">Production Stations</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👨‍🍳</div>
          <div className="stat-number">12</div>
          <div className="stat-label">Expert Bakers</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🕒</div>
          <div className="stat-number">72</div>
          <div className="stat-label">Hours per Batch</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-number">100%</div>
          <div className="stat-label">Quality Checked</div>
        </div>
      </div>

      <div className="tour-cta">
        <h3>Want to Visit in Person?</h3>
        <p>Book a real bakery tour and taste biscuits fresh from the oven!</p>
        <button className="book-tour-btn">
          Book a Real Tour
        </button>
      </div>
    </div>
  );
};

export default VirtualBakeryTour;