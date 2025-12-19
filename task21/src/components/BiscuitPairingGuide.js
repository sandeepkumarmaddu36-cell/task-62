// components/BiscuitPairingGuide.js
import React, { useState } from 'react';
import './BiscuitPairingGuide.css';

const BiscuitPairingGuide = () => {
  const [selectedBiscuit, setSelectedBiscuit] = useState(null);
  const [selectedDrink, setSelectedDrink] = useState(null);
  const [activeTab, setActiveTab] = useState('biscuits');

  const biscuits = [
    {
      id: 1,
      name: "Classic Butter Cookie",
      type: "Sweet & Buttery",
      flavorProfile: ["Buttery", "Crisp", "Simple"],
      icon: "🍪",
      color: "#ffd9b3"
    },
    {
      id: 2,
      name: "Savory Cheese Cracker",
      type: "Savory & Cheesy",
      flavorProfile: ["Cheesy", "Salty", "Herby"],
      icon: "🧀",
      color: "#f4a460"
    },
    {
      id: 3,
      name: "Chocolate Chip Delight",
      type: "Chocolatey & Sweet",
      flavorProfile: ["Chocolate", "Sweet", "Chewy"],
      icon: "🍫",
      color: "#8b4513"
    },
    {
      id: 4,
      name: "Lemon Zest Shortbread",
      type: "Citrus & Sweet",
      flavorProfile: ["Lemon", "Buttery", "Tangy"],
      icon: "🍋",
      color: "#ffd700"
    },
    {
      id: 5,
      name: "Ginger Spice Snap",
      type: "Spicy & Sweet",
      flavorProfile: ["Ginger", "Spicy", "Warm"],
      icon: "🔥",
      color: "#d2691e"
    },
    {
      id: 6,
      name: "Everything Bagel Cracker",
      type: "Savory & Spiced",
      flavorProfile: ["Sesame", "Garlic", "Savory"],
      icon: "🥯",
      color: "#795548"
    }
  ];

  const drinks = [
    {
      id: 1,
      name: "English Breakfast Tea",
      type: "Black Tea",
      temperature: "Hot",
      strength: "Medium",
      flavorNotes: ["Malty", "Robust", "Smooth"],
      icon: "☕",
      color: "#6d4c41"
    },
    {
      id: 2,
      name: "Earl Grey",
      type: "Flavored Tea",
      temperature: "Hot",
      strength: "Medium",
      flavorNotes: ["Bergamot", "Citrus", "Floral"],
      icon: "🌿",
      color: "#5d4037"
    },
    {
      id: 3,
      name: "French Press Coffee",
      type: "Coffee",
      temperature: "Hot",
      strength: "Strong",
      flavorNotes: ["Bold", "Nutty", "Full-bodied"],
      icon: "☕",
      color: "#3e2723"
    },
    {
      id: 4,
      name: "Chardonnay",
      type: "White Wine",
      temperature: "Chilled",
      strength: "Medium",
      flavorNotes: ["Buttery", "Oak", "Citrus"],
      icon: "🍷",
      color: "#ffeb3b"
    },
    {
      id: 5,
      name: "Craft IPA",
      type: "Beer",
      temperature: "Cold",
      strength: "Strong",
      flavorNotes: ["Hoppy", "Citrus", "Bitter"],
      icon: "🍺",
      color: "#ff9800"
    },
    {
      id: 6,
      name: "Sparkling Water",
      type: "Non-Alcoholic",
      temperature: "Cold",
      strength: "Light",
      flavorNotes: ["Clean", "Crisp", "Refreshing"],
      icon: "💧",
      color: "#4fc3f7"
    }
  ];

  const pairings = {
    // Biscuit ID -> Recommended Drink IDs
    1: [1, 2, 4],  // Butter Cookie with teas and white wine
    2: [3, 5, 6],  // Cheese Cracker with coffee, beer, sparkling water
    3: [1, 3, 4],  // Chocolate Chip with tea, coffee, wine
    4: [2, 4, 6],  // Lemon Shortbread with Earl Grey, wine, sparkling
    5: [1, 3, 5],  // Ginger Snap with black tea, coffee, beer
    6: [3, 5, 6]   // Everything Bagel with coffee, beer, sparkling
  };

  const getPairingNotes = (biscuitId, drinkId) => {
    const pairingMap = {
      '1-1': "The buttery notes complement the malty tea perfectly",
      '1-2': "Earl Grey's citrus enhances the simple butter flavor",
      '1-4': "Chardonnay's buttery notes create a luxurious pairing",
      '2-3': "Coffee cuts through the cheese's richness",
      '2-5': "IPA's hops balance the savory cracker",
      '2-6': "Sparkling water cleanses the palate between bites",
      '3-1': "Tea balances the sweetness of chocolate",
      '3-3': "Bold coffee stands up to rich chocolate",
      '3-4': "Wine's acidity cuts through chocolate's richness",
      '4-2': "Earl Grey's bergamot amplifies the lemon flavor",
      '4-4': "Citrus notes in wine pair beautifully with lemon",
      '4-6': "Sparkling water highlights the lemon's freshness",
      '5-1': "Robust tea complements ginger's warmth",
      '5-3': "Strong coffee enhances ginger's spice",
      '5-5': "Bitter beer contrasts with spicy ginger",
      '6-3': "Coffee's bitterness balances savory bagel seasoning",
      '6-5': "Beer's complexity matches the savory cracker",
      '6-6': "Sparkling water refreshes after savory bites"
    };
    return pairingMap[`${biscuitId}-${drinkId}`] || "A classic pairing that never disappoints";
  };

  const getRecommendedDrinks = (biscuitId) => {
    return pairings[biscuitId] || [];
  };

  const getRecommendedBiscuits = (drinkId) => {
    return Object.entries(pairings)
      .filter(([_, drinkIds]) => drinkIds.includes(drinkId))
      .map(([biscuitId]) => parseInt(biscuitId));
  };

  const handleBiscuitSelect = (biscuit) => {
    setSelectedBiscuit(biscuit);
    setSelectedDrink(null);
    setActiveTab('pairings');
  };

  const handleDrinkSelect = (drink) => {
    setSelectedDrink(drink);
    setSelectedBiscuit(null);
    setActiveTab('pairings');
  };

  const resetSelection = () => {
    setSelectedBiscuit(null);
    setSelectedDrink(null);
    setActiveTab('biscuits');
  };

  return (
    <div className="pairing-guide">
      <div className="pairing-header">
        <h2>🥂 Perfect Pairing Guide</h2>
        <p className="subtitle">Discover the best drinks to pair with your favorite biscuits</p>
      </div>

      <div className="pairing-tabs">
        <button 
          className={`tab-btn ${activeTab === 'biscuits' ? 'active' : ''}`}
          onClick={() => setActiveTab('biscuits')}
        >
          🍪 Start with Biscuit
        </button>
        <button 
          className={`tab-btn ${activeTab === 'drinks' ? 'active' : ''}`}
          onClick={() => setActiveTab('drinks')}
        >
          🍷 Start with Drink
        </button>
        <button 
          className={`tab-btn ${activeTab === 'pairings' ? 'active' : ''}`}
          onClick={() => setActiveTab('pairings')}
        >
          🔄 See Pairings
        </button>
      </div>

      <div className="pairing-content">
        {activeTab === 'biscuits' && (
          <div className="biscuit-selection">
            <h3>Choose Your Biscuit</h3>
            <p className="selection-description">
              Select a biscuit to see recommended drink pairings
            </p>
            
            <div className="biscuits-grid">
              {biscuits.map(biscuit => (
                <div
                  key={biscuit.id}
                  className="biscuit-card"
                  onClick={() => handleBiscuitSelect(biscuit)}
                  style={{ borderColor: biscuit.color }}
                >
                  <div className="biscuit-icon">{biscuit.icon}</div>
                  <div className="biscuit-info">
                    <h4>{biscuit.name}</h4>
                    <p className="biscuit-type">{biscuit.type}</p>
                    <div className="flavor-tags">
                      {biscuit.flavorProfile.map((flavor, index) => (
                        <span key={index} className="flavor-tag">{flavor}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'drinks' && (
          <div className="drink-selection">
            <h3>Choose Your Drink</h3>
            <p className="selection-description">
              Select a drink to see compatible biscuit pairings
            </p>
            
            <div className="drinks-grid">
              {drinks.map(drink => (
                <div
                  key={drink.id}
                  className="drink-card"
                  onClick={() => handleDrinkSelect(drink)}
                  style={{ borderColor: drink.color }}
                >
                  <div className="drink-icon">{drink.icon}</div>
                  <div className="drink-info">
                    <h4>{drink.name}</h4>
                    <p className="drink-type">{drink.type}</p>
                    <div className="drink-details">
                      <span className="detail">{drink.temperature}</span>
                      <span className="detail">{drink.strength}</span>
                    </div>
                    <div className="flavor-tags">
                      {drink.flavorNotes.map((note, index) => (
                        <span key={index} className="flavor-tag">{note}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'pairings' && (selectedBiscuit || selectedDrink) && (
          <div className="pairing-results">
            <div className="pairing-header-info">
              <button className="back-btn" onClick={resetSelection}>
                ← Back to Selection
              </button>
              
              <div className="selected-items">
                {selectedBiscuit && (
                  <div className="selected-item biscuit">
                    <span className="item-icon">{selectedBiscuit.icon}</span>
                    <span className="item-name">{selectedBiscuit.name}</span>
                  </div>
                )}
                
                <div className="pairing-symbol">+</div>
                
                {selectedDrink && (
                  <div className="selected-item drink">
                    <span className="item-icon">{selectedDrink.icon}</span>
                    <span className="item-name">{selectedDrink.name}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="pairing-suggestions">
              {selectedBiscuit && (
                <div className="suggested-drinks">
                  <h4>Recommended Drinks for {selectedBiscuit.name}</h4>
                  <div className="suggestions-grid">
                    {getRecommendedDrinks(selectedBiscuit.id).map(drinkId => {
                      const drink = drinks.find(d => d.id === drinkId);
                      return (
                        <div key={drink.id} className="suggestion-card">
                          <div 
                            className="suggestion-icon"
                            style={{ backgroundColor: drink.color }}
                          >
                            {drink.icon}
                          </div>
                          <div className="suggestion-info">
                            <h5>{drink.name}</h5>
                            <p className="suggestion-type">{drink.type}</p>
                            <p className="pairing-note">
                              {getPairingNotes(selectedBiscuit.id, drink.id)}
                            </p>
                            <button 
                              className="pair-btn"
                              onClick={() => setSelectedDrink(drink)}
                            >
                              Select This Pairing
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedDrink && (
                <div className="suggested-biscuits">
                  <h4>Recommended Biscuits for {selectedDrink.name}</h4>
                  <div className="suggestions-grid">
                    {getRecommendedBiscuits(selectedDrink.id).map(biscuitId => {
                      const biscuit = biscuits.find(b => b.id === biscuitId);
                      return (
                        <div key={biscuit.id} className="suggestion-card">
                          <div 
                            className="suggestion-icon"
                            style={{ backgroundColor: biscuit.color }}
                          >
                            {biscuit.icon}
                          </div>
                          <div className="suggestion-info">
                            <h5>{biscuit.name}</h5>
                            <p className="suggestion-type">{biscuit.type}</p>
                            <p className="pairing-note">
                              {getPairingNotes(biscuit.id, selectedDrink.id)}
                            </p>
                            <button 
                              className="pair-btn"
                              onClick={() => setSelectedBiscuit(biscuit)}
                            >
                              Select This Pairing
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {selectedBiscuit && selectedDrink && (
                <div className="perfect-pairing">
                  <div className="pairing-badge">✨ Perfect Match</div>
                  <div className="pairing-details">
                    <div className="pairing-visual">
                      <div className="pairing-left">
                        <div 
                          className="pairing-icon large"
                          style={{ backgroundColor: selectedBiscuit.color }}
                        >
                          {selectedBiscuit.icon}
                        </div>
                        <div className="pairing-name">{selectedBiscuit.name}</div>
                      </div>
                      
                      <div className="pairing-center">
                        <div className="pairing-heart">❤️</div>
                        <div className="pairing-text">Perfect Together</div>
                      </div>
                      
                      <div className="pairing-right">
                        <div 
                          className="pairing-icon large"
                          style={{ backgroundColor: selectedDrink.color }}
                        >
                          {selectedDrink.icon}
                        </div>
                        <div className="pairing-name">{selectedDrink.name}</div>
                      </div>
                    </div>
                    
                    <div className="pairing-notes">
                      <h5>Why This Pairing Works</h5>
                      <p>{getPairingNotes(selectedBiscuit.id, selectedDrink.id)}</p>
                      
                      <div className="pairing-tips">
                        <h6>Serving Tips:</h6>
                        <ul>
                          <li>Serve biscuits at room temperature</li>
                          <li>Maintain drink at recommended temperature</li>
                          <li>Take small sips between bites</li>
                          <li>Let flavors develop on your palate</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="pairing-principles">
        <h3>🎓 Pairing Principles</h3>
        <div className="principles-grid">
          <div className="principle-card">
            <div className="principle-icon">⚖️</div>
            <h4>Balance</h4>
            <p>Sweet biscuits pair well with bitter drinks, and vice versa</p>
          </div>
          <div className="principle-card">
            <div className="principle-icon">✨</div>
            <h4>Complement</h4>
            <p>Similar flavor profiles enhance each other</p>
          </div>
          <div className="principle-card">
            <div className="principle-icon">🔄</div>
            <h4>Contrast</h4>
            <p>Opposing textures and flavors create excitement</p>
          </div>
          <div className="principle-card">
            <div className="principle-icon">🧼</div>
            <h4>Cleanse</h4>
            <p>Some drinks cleanse the palate between bites</p>
          </div>
        </div>
      </div>

      <div className="pairing-cta">
        <h3>Ready to Host a Pairing Party?</h3>
        <p>Download our complete pairing guide and shopping list</p>
        <div className="cta-buttons">
          <button className="download-guide-btn">
            📥 Download Pairing Guide
          </button>
          <button className="create-bundle-btn">
            🛍️ Create Pairing Bundle
          </button>
        </div>
      </div>
    </div>
  );
};

export default BiscuitPairingGuide;