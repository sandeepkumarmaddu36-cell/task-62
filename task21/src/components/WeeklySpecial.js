// components/WeeklySpecial.js
import React from 'react';

const WeeklySpecial = ({ addToCart }) => {
  const weeklySpecial = {
    id: 101,
    name: "Honey Almond Crunch",
    description: "Premium almonds coated in honey with a crispy caramelized finish.",
    price: 6.99,
    originalPrice: 8.99,
    discount: 22,
    type: "sweet",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1623334044303-241021148842?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
    limited: true,
    stock: 15
  };

  return (
    <div className="weekly-special">
      <div className="special-badge">🔥 Weekly Special</div>
      <div className="special-content">
        <div className="special-image">
          <img src={weeklySpecial.image} alt={weeklySpecial.name} />
        </div>
        <div className="special-info">
          <h3>{weeklySpecial.name}</h3>
          <p className="special-description">{weeklySpecial.description}</p>
          
          <div className="special-pricing">
            <div className="price-container">
              <span className="current-price">${weeklySpecial.price.toFixed(2)}</span>
              <span className="original-price">${weeklySpecial.originalPrice.toFixed(2)}</span>
              <span className="discount-badge">Save {weeklySpecial.discount}%</span>
            </div>
            
            <div className="special-meta">
              <span className="special-rating">⭐ {weeklySpecial.rating}</span>
              <span className="stock-info">
                {weeklySpecial.stock > 10 ? 'In Stock' : 
                 weeklySpecial.stock > 0 ? `Only ${weeklySpecial.stock} left!` : 'Out of Stock'}
              </span>
            </div>
            
            <button 
              className="special-add-btn"
              onClick={() => addToCart(weeklySpecial)}
              disabled={weeklySpecial.stock === 0}
            >
              {weeklySpecial.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
            
            <div className="special-features">
              <div className="feature">
                <span className="feature-icon">🚚</span>
                <span>Free Shipping</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🎁</span>
                <span>Gift Box Included</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeeklySpecial;