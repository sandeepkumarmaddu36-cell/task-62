// components/SustainabilityTracker.js
import React, { useState, useEffect } from 'react';
import './SustainabilityTracker.css';

const SustainabilityTracker = () => {
  const [impactStats, setImpactStats] = useState({
    treesSaved: 1250,
    co2Reduced: 5400, // kg
    plasticSaved: 3200, // kg
    waterSaved: 85000, // liters
    localFarmersSupported: 42,
    solarEnergy: 65000 // kWh
  });

  const [userContributions, setUserContributions] = useState({
    orders: 1,
    ecoPackaging: true,
    carbonNeutral: false,
    localShipping: false
  });

  const [activeTab, setActiveTab] = useState('environment');

  const environmentalInitiatives = [
    {
      id: 1,
      title: "Eco-Friendly Packaging",
      description: "100% biodegradable and compostable packaging materials",
      impact: "Saves 2kg of plastic per order",
      icon: "🌱",
      progress: 100
    },
    {
      id: 2,
      title: "Solar-Powered Bakery",
      description: "Our bakery runs on 100% renewable solar energy",
      impact: "Reduces CO2 by 12 tons annually",
      icon: "☀️",
      progress: 85
    },
    {
      id: 3,
      title: "Water Conservation",
      description: "Advanced water recycling and conservation systems",
      impact: "Saves 50,000 liters of water monthly",
      icon: "💧",
      progress: 92
    },
    {
      id: 4,
      title: "Zero Food Waste",
      description: "All food waste composted or donated",
      impact: "0% waste to landfill",
      icon: "♻️",
      progress: 95
    }
  ];

  const socialInitiatives = [
    {
      id: 1,
      title: "Local Farmer Support",
      description: "Direct partnerships with local organic farmers",
      impact: "Supports 42 family farms",
      icon: "👨‍🌾",
      progress: 100
    },
    {
      id: 2,
      title: "Fair Wage Commitment",
      description: "Living wage for all employees and suppliers",
      impact: "200+ workers earning fair wages",
      icon: "💰",
      progress: 100
    },
    {
      id: 3,
      title: "Community Baking Classes",
      description: "Free baking classes for underserved communities",
      impact: "500+ participants annually",
      icon: "👨‍🍳",
      progress: 75
    },
    {
      id: 4,
      title: "Food Donation Program",
      description: "Daily donations to local food banks",
      impact: "10,000+ biscuits donated yearly",
      icon: "❤️",
      progress: 88
    }
  ];

  const userOptions = [
    {
      id: 'ecoPackaging',
      title: "Eco-Friendly Packaging",
      description: "Choose biodegradable packaging (+$0.50)",
      icon: "📦",
      cost: 0.50,
      impact: "Saves 200g plastic per order"
    },
    {
      id: 'carbonNeutral',
      title: "Carbon Neutral Shipping",
      description: "Offset shipping emissions (+$1.00)",
      icon: "🌍",
      cost: 1.00,
      impact: "Offsets 5kg CO2 per order"
    },
    {
      id: 'localShipping',
      title: "Local Delivery",
      description: "Bike delivery for local orders",
      icon: "🚲",
      cost: 0,
      impact: "Zero emissions delivery"
    },
    {
      id: 'donation',
      title: "Plant a Tree",
      description: "Add $1 to plant a tree",
      icon: "🌳",
      cost: 1.00,
      impact: "Plants 1 tree per donation"
    }
  ];

  const calculateUserImpact = () => {
    let impact = {
      plasticSaved: 0,
      co2Reduced: 0,
      treesPlanted: 0
    };

    if (userContributions.ecoPackaging) {
      impact.plasticSaved += 0.2; // kg
    }
    if (userContributions.carbonNeutral) {
      impact.co2Reduced += 5; // kg
    }
    if (userContributions.donation) {
      impact.treesPlanted += 1;
    }

    return impact;
  };

  const toggleUserOption = (optionId) => {
    setUserContributions(prev => ({
      ...prev,
      [optionId]: !prev[optionId]
    }));
  };

  const userImpact = calculateUserImpact();

  return (
    <div className="sustainability-tracker">
      <div className="sustainability-header">
        <h2>🌍 Our Sustainability Journey</h2>
        <p className="subtitle">Track our environmental impact and join us in creating a better world</p>
      </div>

      <div className="impact-overview">
        <div className="impact-stats">
          <div className="stat-card environmental">
            <div className="stat-icon">🌳</div>
            <div className="stat-number">{impactStats.treesSaved.toLocaleString()}+</div>
            <div className="stat-label">Trees Saved</div>
            <div className="stat-description">Through sustainable paper practices</div>
          </div>
          <div className="stat-card environmental">
            <div className="stat-icon">☁️</div>
            <div className="stat-number">{impactStats.co2Reduced.toLocaleString()}kg</div>
            <div className="stat-label">CO2 Reduced</div>
            <div className="stat-description">Through renewable energy use</div>
          </div>
          <div className="stat-card environmental">
            <div className="stat-icon">🚫</div>
            <div className="stat-number">{impactStats.plasticSaved.toLocaleString()}kg</div>
            <div className="stat-label">Plastic Saved</div>
            <div className="stat-description">Eco-friendly packaging</div>
          </div>
          <div className="stat-card social">
            <div className="stat-icon">👨‍🌾</div>
            <div className="stat-number">{impactStats.localFarmersSupported}+</div>
            <div className="stat-label">Farmers Supported</div>
            <div className="stat-description">Local organic partnerships</div>
          </div>
        </div>
      </div>

      <div className="initiatives-tabs">
        <div className="tab-buttons">
          <button
            className={`tab-btn ${activeTab === 'environment' ? 'active' : ''}`}
            onClick={() => setActiveTab('environment')}
          >
            🌱 Environmental
          </button>
          <button
            className={`tab-btn ${activeTab === 'social' ? 'active' : ''}`}
            onClick={() => setActiveTab('social')}
          >
            👥 Social Impact
          </button>
          <button
            className={`tab-btn ${activeTab === 'personal' ? 'active' : ''}`}
            onClick={() => setActiveTab('personal')}
          >
            🏆 Your Impact
          </button>
        </div>

        <div className="tab-content">
          {activeTab === 'environment' && (
            <div className="initiatives-grid">
              {environmentalInitiatives.map(initiative => (
                <div key={initiative.id} className="initiative-card">
                  <div className="initiative-header">
                    <div className="initiative-icon">{initiative.icon}</div>
                    <h3>{initiative.title}</h3>
                  </div>
                  <p className="initiative-description">{initiative.description}</p>
                  <div className="initiative-impact">{initiative.impact}</div>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${initiative.progress}%` }}
                      />
                    </div>
                    <div className="progress-label">{initiative.progress}% Complete</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'social' && (
            <div className="initiatives-grid">
              {socialInitiatives.map(initiative => (
                <div key={initiative.id} className="initiative-card">
                  <div className="initiative-header">
                    <div className="initiative-icon">{initiative.icon}</div>
                    <h3>{initiative.title}</h3>
                  </div>
                  <p className="initiative-description">{initiative.description}</p>
                  <div className="initiative-impact">{initiative.impact}</div>
                  <div className="progress-container">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${initiative.progress}%` }}
                      />
                    </div>
                    <div className="progress-label">{initiative.progress}% Complete</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'personal' && (
            <div className="personal-impact">
              <div className="user-impact-summary">
                <h3>Your Contribution</h3>
                <p className="impact-description">
                  With {userContributions.orders} order{userContributions.orders > 1 ? 's' : ''}, 
                  you've contributed to our sustainability efforts.
                </p>
                
                <div className="user-stats">
                  <div className="user-stat">
                    <div className="user-stat-icon">🚫</div>
                    <div className="user-stat-value">{userImpact.plasticSaved.toFixed(1)}kg</div>
                    <div className="user-stat-label">Plastic Saved</div>
                  </div>
                  <div className="user-stat">
                    <div className="user-stat-icon">☁️</div>
                    <div className="user-stat-value">{userImpact.co2Reduced}kg</div>
                    <div className="user-stat-label">CO2 Offset</div>
                  </div>
                  <div className="user-stat">
                    <div className="user-stat-icon">🌳</div>
                    <div className="user-stat-value">{userImpact.treesPlanted}</div>
                    <div className="user-stat-label">Trees Planted</div>
                  </div>
                </div>
              </div>

              <div className="user-options">
                <h4>Enhance Your Impact</h4>
                <p className="options-description">
                  Choose additional options to increase your positive impact:
                </p>
                
                <div className="options-grid">
                  {userOptions.map(option => (
                    <div
                      key={option.id}
                      className={`option-card ${userContributions[option.id] ? 'selected' : ''}`}
                      onClick={() => toggleUserOption(option.id)}
                    >
                      <div className="option-header">
                        <div className="option-icon">{option.icon}</div>
                        <div className="option-title">{option.title}</div>
                      </div>
                      <p className="option-description">{option.description}</p>
                      <div className="option-impact">{option.impact}</div>
                      <div className="option-cost">
                        {option.cost > 0 ? `+$${option.cost.toFixed(2)}` : 'Free'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="impact-certificate">
                <h4>🌍 Your Sustainability Certificate</h4>
                <div className="certificate-card">
                  <div className="certificate-header">
                    <div className="certificate-icon">🏆</div>
                    <h5>Sustainability Champion</h5>
                  </div>
                  <p className="certificate-text">
                    For choosing eco-friendly options and supporting sustainable practices
                  </p>
                  <div className="certificate-details">
                    <div className="detail">
                      <span className="detail-label">Impact Level:</span>
                      <span className="detail-value">Green Champion</span>
                    </div>
                    <div className="detail">
                      <span className="detail-label">Date Joined:</span>
                      <span className="detail-value">{new Date().toLocaleDateString()}</span>
                    </div>
                  </div>
                  <button className="download-certificate-btn">
                    📄 Download Certificate
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="sustainability-goals">
        <h3>🌱 Our 2024 Sustainability Goals</h3>
        <div className="goals-grid">
          <div className="goal-card">
            <div className="goal-icon">🎯</div>
            <div className="goal-title">100% Renewable Energy</div>
            <div className="goal-progress">85% Complete</div>
          </div>
          <div className="goal-card">
            <div className="goal-icon">🎯</div>
            <div className="goal-title">Zero Plastic Packaging</div>
            <div className="goal-progress">95% Complete</div>
          </div>
          <div className="goal-card">
            <div className="goal-icon">🎯</div>
            <div className="goal-title">Carbon Neutral Operations</div>
            <div className="goal-progress">78% Complete</div>
          </div>
          <div className="goal-card">
            <div className="goal-icon">🎯</div>
            <div className="goal-title">Support 50+ Local Farms</div>
            <div className="goal-progress">84% Complete</div>
          </div>
        </div>
      </div>

      <div className="sustainability-cta">
        <h3>Join Our Sustainability Journey</h3>
        <p>
          Every order contributes to our environmental and social initiatives. 
          Together, we're baking a better future.
        </p>
        <div className="cta-buttons">
          <button className="learn-more-btn">
            📚 Learn More About Our Initiatives
          </button>
          <button className="report-btn">
            📊 View Annual Sustainability Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default SustainabilityTracker;