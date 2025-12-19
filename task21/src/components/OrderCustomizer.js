// components/OrderCustomizer.js
import React, { useState } from 'react';

const OrderCustomizer = ({ addToCart }) => {
  const [baseBiscuit, setBaseBiscuit] = useState(null);
  const [toppings, setToppings] = useState([]);
  const [drizzle, setDrizzle] = useState(null);
  const [packaging, setPackaging] = useState('standard');
  const [quantity, setQuantity] = useState(12);
  const [message, setMessage] = useState('');

  const baseOptions = [
    { id: 1, name: "Classic Butter", price: 3.99, color: "#ffd9b3" },
    { id: 2, name: "Chocolate Chip", price: 4.49, color: "#8b4513" },
    { id: 3, name: "Sugar Cookie", price: 3.79, color: "#f0f0f0" },
    { id: 4, name: "Ginger Snap", price: 4.29, color: "#d2691e" },
    { id: 5, name: "Shortbread", price: 4.19, color: "#fff9f0" },
    { id: 6, name: "Oatmeal", price: 3.89, color: "#f4a460" }
  ];

  const toppingOptions = [
    { id: 1, name: "Rainbow Sprinkles", price: 0.99, icon: "🌈" },
    { id: 2, name: "Chocolate Chips", price: 1.49, icon: "🍫" },
    { id: 3, name: "Sea Salt Flakes", price: 0.79, icon: "🧂" },
    { id: 4, name: "Crushed Nuts", price: 1.29, icon: "🥜" },
    { id: 5, name: "Dried Fruit", price: 1.19, icon: "🍓" },
    { id: 6, name: "Coconut Flakes", price: 0.89, icon: "🥥" },
    { id: 7, name: "Cookie Crumbles", price: 0.69, icon: "🍪" },
    { id: 8, name: "Edible Gold Dust", price: 2.99, icon: "⭐" }
  ];

  const drizzleOptions = [
    { id: 1, name: "None", price: 0, icon: "🚫" },
    { id: 2, name: "Dark Chocolate", price: 1.99, icon: "🍫" },
    { id: 3, name: "White Chocolate", price: 1.99, icon: "⚪" },
    { id: 4, name: "Caramel", price: 1.79, icon: "🍯" },
    { id: 5, name: "Royal Icing", price: 1.49, icon: "🍰" }
  ];

  const packagingOptions = [
    { id: 'standard', name: "Standard Box", price: 0, icon: "📦" },
    { id: 'gift', name: "Gift Box", price: 3.99, icon: "🎁" },
    { id: 'tin', name: "Collector's Tin", price: 6.99, icon: "🥫" },
    { id: 'party', name: "Party Tray", price: 4.99, icon: "🎉" }
  ];

  const toggleTopping = (topping) => {
    if (toppings.find(t => t.id === topping.id)) {
      setToppings(toppings.filter(t => t.id !== topping.id));
    } else {
      setToppings([...toppings, topping]);
    }
  };

  const calculateTotal = () => {
    let total = 0;
    
    if (baseBiscuit) {
      total += baseBiscuit.price * quantity;
    }
    
    toppings.forEach(topping => {
      total += topping.price * quantity;
    });
    
    if (drizzle && drizzle.price > 0) {
      total += drizzle.price * quantity;
    }
    
    const packagingOption = packagingOptions.find(p => p.id === packaging);
    if (packagingOption) {
      total += packagingOption.price;
    }
    
    return total;
  };

  const createCustomOrder = () => {
    if (!baseBiscuit) {
      alert("Please select a base biscuit first!");
      return;
    }

    const customOrder = {
      id: `custom-${Date.now()}`,
      name: `Custom ${baseBiscuit.name} Biscuits`,
      description: `Customized biscuits with ${toppings.length > 0 ? toppings.map(t => t.name).join(', ') : 'no toppings'}${drizzle && drizzle.price > 0 ? ` and ${drizzle.name} drizzle` : ''}`,
      price: calculateTotal(),
      type: "custom",
      base: baseBiscuit,
      toppings: toppings,
      drizzle: drizzle,
      packaging: packaging,
      quantity: quantity,
      message: message
    };
    
    addToCart(customOrder);
    
    alert(`🎉 Your custom order has been added to cart!\n\nTotal: $${calculateTotal().toFixed(2)}`);
    
    // Reset form
    setBaseBiscuit(null);
    setToppings([]);
    setDrizzle(null);
    setPackaging('standard');
    setQuantity(12);
    setMessage('');
  };

  const renderPreview = () => {
    const baseColor = baseBiscuit ? baseBiscuit.color : '#f0f0f0';
    
    return (
      <div className="custom-preview">
        <h4>Your Custom Biscuit Preview</h4>
        <div className="biscuit-preview">
          <div 
            className="preview-base"
            style={{ backgroundColor: baseColor }}
          >
            {baseBiscuit ? baseBiscuit.name : 'Select Base'}
          </div>
          
          {toppings.length > 0 && (
            <div className="preview-toppings">
              {toppings.slice(0, 3).map((topping, index) => (
                <div key={index} className="preview-topping">
                  {topping.icon}
                </div>
              ))}
              {toppings.length > 3 && (
                <div className="preview-more">+{toppings.length - 3}</div>
              )}
            </div>
          )}
          
          {drizzle && drizzle.price > 0 && (
            <div className="preview-drizzle">
              <span className="drizzle-icon">{drizzle.icon}</span>
              <span className="drizzle-name">{drizzle.name}</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="order-customizer">
      <div className="customizer-header">
        <h2>🎨 Design Your Dream Biscuits</h2>
        <p className="subtitle">Create completely customized biscuits with our interactive designer</p>
      </div>

      <div className="customizer-steps">
        <div className="step active">1. Choose Base</div>
        <div className={baseBiscuit ? "step active" : "step"}>2. Add Toppings</div>
        <div className={toppings.length > 0 ? "step active" : "step"}>3. Finishing Touches</div>
        <div className="step">4. Complete</div>
      </div>

      <div className="customizer-content">
        <div className="customizer-sidebar">
          {renderPreview()}
          
          <div className="summary-card">
            <h4>Order Summary</h4>
            <div className="summary-details">
              {baseBiscuit && (
                <div className="summary-item">
                  <span>{baseBiscuit.name} Base</span>
                  <span>${baseBiscuit.price.toFixed(2)} × {quantity}</span>
                </div>
              )}
              
              {toppings.map(topping => (
                <div key={topping.id} className="summary-item">
                  <span>+ {topping.name}</span>
                  <span>${topping.price.toFixed(2)} × {quantity}</span>
                </div>
              ))}
              
              {drizzle && drizzle.price > 0 && (
                <div className="summary-item">
                  <span>+ {drizzle.name} Drizzle</span>
                  <span>${drizzle.price.toFixed(2)} × {quantity}</span>
                </div>
              )}
              
              <div className="summary-item">
                <span>Packaging</span>
                <span>${packagingOptions.find(p => p.id === packaging)?.price.toFixed(2)}</span>
              </div>
              
              <div className="summary-total">
                <span>Total</span>
                <span>${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="customizer-main">
          <div className="customizer-section">
            <h3>Step 1: Choose Your Base Biscuit</h3>
            <div className="base-options">
              {baseOptions.map(option => (
                <button
                  key={option.id}
                  className={`base-option ${baseBiscuit?.id === option.id ? 'selected' : ''}`}
                  style={{ backgroundColor: option.color }}
                  onClick={() => setBaseBiscuit(option)}
                >
                  <div className="base-name">{option.name}</div>
                  <div className="base-price">${option.price.toFixed(2)}/dozen</div>
                </button>
              ))}
            </div>
          </div>

          {baseBiscuit && (
            <div className="customizer-section">
              <h3>Step 2: Add Toppings & Mix-ins</h3>
              <p className="section-note">Select as many as you like!</p>
              <div className="toppings-grid">
                {toppingOptions.map(topping => (
                  <button
                    key={topping.id}
                    className={`topping-option ${
                      toppings.find(t => t.id === topping.id) ? 'selected' : ''
                    }`}
                    onClick={() => toggleTopping(topping)}
                  >
                    <div className="topping-icon">{topping.icon}</div>
                    <div className="topping-name">{topping.name}</div>
                    <div className="topping-price">+${topping.price.toFixed(2)}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {baseBiscuit && toppings.length > 0 && (
            <div className="customizer-section">
              <h3>Step 3: Finishing Touches</h3>
              
              <div className="drizzle-options">
                <h4>Select Drizzle</h4>
                <div className="drizzle-buttons">
                  {drizzleOptions.map(option => (
                    <button
                      key={option.id}
                      className={`drizzle-btn ${drizzle?.id === option.id ? 'selected' : ''}`}
                      onClick={() => setDrizzle(option)}
                    >
                      <span className="drizzle-icon">{option.icon}</span>
                      <span className="drizzle-name">{option.name}</span>
                      <span className="drizzle-price">
                        {option.price > 0 ? `+$${option.price.toFixed(2)}` : 'Free'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="packaging-options">
                <h4>Choose Packaging</h4>
                <div className="packaging-buttons">
                  {packagingOptions.map(option => (
                    <button
                      key={option.id}
                      className={`packaging-btn ${packaging === option.id ? 'selected' : ''}`}
                      onClick={() => setPackaging(option.id)}
                    >
                      <span className="packaging-icon">{option.icon}</span>
                      <div className="packaging-info">
                        <div className="packaging-name">{option.name}</div>
                        <div className="packaging-price">
                          {option.price > 0 ? `+$${option.price.toFixed(2)}` : 'Included'}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="quantity-section">
                <h4>Quantity: {quantity} biscuits</h4>
                <input
                  type="range"
                  min="6"
                  max="48"
                  step="6"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                />
                <div className="quantity-labels">
                  <span>6</span>
                  <span>12</span>
                  <span>24</span>
                  <span>36</span>
                  <span>48</span>
                </div>
              </div>

              <div className="message-section">
                <h4>Add a Custom Message (Optional)</h4>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Add a special message for your order..."
                  maxLength="100"
                />
                <div className="char-count">{message.length}/100 characters</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="customizer-footer">
        <button
          className="create-order-btn"
          onClick={createCustomOrder}
          disabled={!baseBiscuit}
        >
          Add Custom Order to Cart
        </button>
        
        <div className="customizer-features">
          <div className="feature">
            <span className="feature-icon">🎯</span>
            <span>100% Customizable</span>
          </div>
          <div className="feature">
            <span className="feature-icon">🎨</span>
            <span>Unlimited Combinations</span>
          </div>
          <div className="feature">
            <span className="feature-icon">👑</span>
            <span>Perfect for Special Occasions</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderCustomizer;