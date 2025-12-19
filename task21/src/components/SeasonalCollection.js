// components/SeasonalCollection.js
import React, { useState } from 'react';

const SeasonalCollection = ({ addToCart }) => {
  const [activeSeason, setActiveSeason] = useState('winter');

  const seasons = {
    winter: {
      name: 'Winter Wonderland',
      color: '#4a90e2',
      products: [
        { id: 101, name: 'Peppermint Cocoa', price: 5.99, description: 'Rich cocoa with peppermint crunch' },
        { id: 102, name: 'Gingerbread House', price: 6.49, description: 'Spiced gingerbread cookies' },
        { id: 103, name: 'Cinnamon Snowflake', price: 4.99, description: 'Delicate snowflake-shaped cookies' }
      ]
    },
    spring: {
      name: 'Spring Bloom',
      color: '#34c759',
      products: [
        { id: 104, name: 'Lemon Blossom', price: 4.79, description: 'Light lemon cookies with floral notes' },
        { id: 105, name: 'Strawberry Shortcake', price: 5.29, description: 'Strawberry-infused biscuits' },
        { id: 106, name: 'Easter Egg Hunt', price: 6.99, description: 'Colorful egg-shaped cookies' }
      ]
    },
    summer: {
      name: 'Summer Sunshine',
      color: '#ff9500',
      products: [
        { id: 107, name: 'Tropical Coconut', price: 4.99, description: 'Coconut and pineapple cookies' },
        { id: 108, name: 'Beach Day Salted Caramel', price: 5.49, description: 'Salted caramel with sea salt' },
        { id: 109, name: 'Berry Medley', price: 5.79, description: 'Mixed berry explosion' }
      ]
    },
    fall: {
      name: 'Autumn Harvest',
      color: '#ff3b30',
      products: [
        { id: 110, name: 'Pumpkin Spice', price: 5.29, description: 'Warm pumpkin spice cookies' },
        { id: 111, name: 'Apple Cider Donut', price: 4.99, description: 'Apple cider glazed cookies' },
        { id: 112, name: 'Maple Walnut', price: 5.99, description: 'Maple glaze with walnut pieces' }
      ]
    }
  };

  return (
    <div className="seasonal-collection">
      <div className="seasonal-header">
        <h2>🍂 Seasonal Collections</h2>
        <p className="subtitle">Limited edition biscuits for every season</p>
      </div>

      <div className="season-selector">
        {Object.entries(seasons).map(([key, season]) => (
          <button
            key={key}
            className={`season-btn ${activeSeason === key ? 'active' : ''}`}
            style={{
              backgroundColor: activeSeason === key ? season.color : '#f5f5f5',
              borderColor: season.color,
              color: activeSeason === key ? 'white' : season.color
            }}
            onClick={() => setActiveSeason(key)}
          >
            {season.name}
          </button>
        ))}
      </div>

      <div className="seasonal-content">
        <div className="seasonal-info">
          <div 
            className="season-banner"
            style={{ backgroundColor: seasons[activeSeason].color }}
          >
            <h3>{seasons[activeSeason].name} Collection</h3>
            <p className="season-description">
              {activeSeason === 'winter' && 'Warm up with our cozy winter treats'}
              {activeSeason === 'spring' && 'Fresh flavors for spring celebrations'}
              {activeSeason === 'summer' && 'Bright and sunny summer delights'}
              {activeSeason === 'fall' && 'Comforting autumn-inspired creations'}
            </p>
            <div className="season-badge">Limited Time</div>
          </div>
          
          <div className="season-features">
            <div className="feature">
              <span className="feature-icon">🎁</span>
              <div className="feature-content">
                <h4>Special Packaging</h4>
                <p>Seasonal themed gift boxes</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">⏰</span>
              <div className="feature-content">
                <h4>Limited Edition</h4>
                <p>Available for a short time only</p>
              </div>
            </div>
            <div className="feature">
              <span className="feature-icon">🎨</span>
              <div className="feature-content">
                <h4>Unique Designs</h4>
                <p>Seasonal shapes and decorations</p>
              </div>
            </div>
          </div>
        </div>

        <div className="seasonal-products">
          <h3>Featured Products</h3>
          <div className="seasonal-grid">
            {seasons[activeSeason].products.map(product => (
              <div key={product.id} className="seasonal-product">
                <div className="product-image">
                  <div 
                    className="image-placeholder"
                    style={{ backgroundColor: seasons[activeSeason].color + '20' }}
                  >
                    <span className="product-emoji">
                      {activeSeason === 'winter' && '❄️'}
                      {activeSeason === 'spring' && '🌸'}
                      {activeSeason === 'summer' && '☀️'}
                      {activeSeason === 'fall' && '🍁'}
                    </span>
                  </div>
                </div>
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p className="product-description">{product.description}</p>
                  <div className="product-price">${product.price.toFixed(2)}</div>
                  <button
                    className="add-seasonal-btn"
                    style={{ backgroundColor: seasons[activeSeason].color }}
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="collection-note">
        <p>⭐ Seasonal collections are available for 3 months only. Don't miss out!</p>
        <p>📦 Free special edition packaging included</p>
      </div>
    </div>
  );
};

export default SeasonalCollection;