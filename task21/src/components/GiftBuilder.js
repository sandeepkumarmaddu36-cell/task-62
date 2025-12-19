// components/GiftBuilder.js
import React, { useState } from 'react';
import './GiftBuilder.css';

const GiftBuilder = ({ addToCart }) => {
  const [selectedBox, setSelectedBox] = useState('medium');
  const [selectedBiscuits, setSelectedBiscuits] = useState([]);
  const [customMessage, setCustomMessage] = useState('');
  
  const giftBoxes = {
    small: {
      name: "Petite Treat Box",
      price: 19.99,
      maxItems: 3,
      description: "Perfect for a small surprise"
    },
    medium: {
      name: "Classic Gift Box",
      price: 34.99,
      maxItems: 6,
      description: "Our most popular choice"
    },
    large: {
      name: "Premium Feast Box",
      price: 59.99,
      maxItems: 12,
      description: "The ultimate biscuit experience"
    }
  };

  const availableBiscuits = [
    { id: 1, name: "Classic Butter", price: 3.99, type: "sweet" },
    { id: 2, name: "Chocolate Chip", price: 4.49, type: "chocolate" },
    { id: 3, name: "Almond Crunch", price: 5.99, type: "sweet" },
    { id: 4, name: "Cheese Cracker", price: 3.79, type: "savory" },
    { id: 5, name: "Ginger Snap", price: 4.29, type: "sweet" },
    { id: 6, name: "Dark Chocolate", price: 5.49, type: "chocolate" }
  ];

  const toggleBiscuit = (biscuit) => {
    if (selectedBiscuits.find(b => b.id === biscuit.id)) {
      setSelectedBiscuits(selectedBiscuits.filter(b => b.id !== biscuit.id));
    } else if (selectedBiscuits.length < giftBoxes[selectedBox].maxItems) {
      setSelectedBiscuits([...selectedBiscuits, biscuit]);
    }
  };

  const calculateTotal = () => {
    const boxPrice = giftBoxes[selectedBox].price;
    const biscuitsTotal = selectedBiscuits.reduce((sum, biscuit) => sum + biscuit.price, 0);
    return boxPrice + biscuitsTotal;
  };

  const createGiftPackage = () => {
    const giftPackage = {
      id: `gift-${Date.now()}`,
      name: `${giftBoxes[selectedBox].name} Gift Package`,
      description: `Custom gift box with ${selectedBiscuits.length} biscuit selections${customMessage ? ' and personal message' : ''}`,
      price: calculateTotal(),
      type: "gift",
      items: selectedBiscuits,
      boxType: selectedBox,
      message: customMessage
    };
    
    addToCart(giftPackage);
    alert('Gift package added to cart!');
  };

  return (
    <div className="gift-builder">
      <div className="gift-header">
        <h2>🎁 Build Your Custom Gift Box</h2>
        <p className="subtitle">Create the perfect gift for any occasion</p>
      </div>
      
      <div className="gift-steps">
        <div className="step active">1. Choose Box Size</div>
        <div className="step">2. Select Biscuits</div>
        <div className="step">3. Add Message</div>
        <div className="step">4. Complete</div>
      </div>
      
      <div className="gift-content">
        <div className="gift-sidebar">
          <h3>Box Options</h3>
          <div className="box-options">
            {Object.entries(giftBoxes).map(([size, box]) => (
              <div
                key={size}
                className={`box-option ${selectedBox === size ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedBox(size);
                  if (selectedBiscuits.length > box.maxItems) {
                    setSelectedBiscuits(selectedBiscuits.slice(0, box.maxItems));
                  }
                }}
              >
                <div className="box-size">{size.toUpperCase()}</div>
                <div className="box-name">{box.name}</div>
                <div className="box-price">${box.price.toFixed(2)}</div>
                <div className="box-desc">{box.description}</div>
                <div className="box-max">{box.maxItems} biscuits max</div>
              </div>
            ))}
          </div>
          
          <div className="gift-preview">
            <h4>Your Gift Box Preview</h4>
            <div className="preview-items">
              {selectedBiscuits.map(biscuit => (
                <div key={biscuit.id} className="preview-item">
                  {biscuit.name}
                  <button 
                    className="remove-preview"
                    onClick={() => toggleBiscuit(biscuit)}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            {selectedBiscuits.length === 0 && (
              <p className="empty-preview">No biscuits selected yet</p>
            )}
          </div>
        </div>
        
        <div className="gift-main">
          <div className="biscuit-selection">
            <h3>Select Your Biscuits ({selectedBiscuits.length}/{giftBoxes[selectedBox].maxItems})</h3>
            <div className="biscuit-grid">
              {availableBiscuits.map(biscuit => (
                <div
                  key={biscuit.id}
                  className={`biscuit-selector ${
                    selectedBiscuits.find(b => b.id === biscuit.id) ? 'selected' : ''
                  } ${
                    selectedBiscuits.length >= giftBoxes[selectedBox].maxItems && 
                    !selectedBiscuits.find(b => b.id === biscuit.id) ? 'disabled' : ''
                  }`}
                  onClick={() => toggleBiscuit(biscuit)}
                >
                  <div className="selector-name">{biscuit.name}</div>
                  <div className="selector-type">{biscuit.type}</div>
                  <div className="selector-price">${biscuit.price.toFixed(2)}</div>
                  {selectedBiscuits.find(b => b.id === biscuit.id) && (
                    <div className="selected-check">✓</div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          <div className="gift-message">
            <h3>Add a Personal Message (Optional)</h3>
            <textarea
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Write a personal message for the gift recipient..."
              maxLength="200"
            />
            <div className="char-count">{customMessage.length}/200 characters</div>
          </div>
          
          <div className="gift-summary">
            <h3>Order Summary</h3>
            <div className="summary-details">
              <div className="summary-row">
                <span>{giftBoxes[selectedBox].name}</span>
                <span>${giftBoxes[selectedBox].price.toFixed(2)}</span>
              </div>
              {selectedBiscuits.map(biscuit => (
                <div key={biscuit.id} className="summary-row">
                  <span>+ {biscuit.name}</span>
                  <span>${biscuit.price.toFixed(2)}</span>
                </div>
              ))}
              <div className="summary-row total">
                <span>Total</span>
                <span>${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
            
            <button 
              className="create-gift-btn"
              onClick={createGiftPackage}
              disabled={selectedBiscuits.length === 0}
            >
              Add Gift Box to Cart
            </button>
            
            <div className="gift-features">
              <div className="feature">
                <span className="icon">🎀</span>
                <span>Elegant Gift Wrapping</span>
              </div>
              <div className="feature">
                <span className="icon">📝</span>
                <span>Custom Message Card</span>
              </div>
              <div className="feature">
                <span className="icon">🚚</span>
                <span>Free Shipping</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GiftBuilder;