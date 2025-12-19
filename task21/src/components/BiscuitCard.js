// Updated BiscuitCard.js with QuantitySelector
import React, { useState } from 'react';
import QuantitySelector from './QuantitySelector';

const BiscuitCard = ({ biscuit, addToCart, onBiscuitClick }) => {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(biscuit, quantity);
    setQuantity(1);
  };

  return (
    <div className="biscuit-card" onClick={() => onBiscuitClick(biscuit)}>
      <div className="biscuit-image">
        <img src={biscuit.image} alt={biscuit.name} />
      </div>
      
      <div className="biscuit-info">
        <h3>{biscuit.name}</h3>
        <p className="biscuit-description">{biscuit.description}</p>
        
        <div className="biscuit-meta">
          <span className="biscuit-type">{biscuit.type}</span>
          <span className="biscuit-rating">⭐ {biscuit.rating}</span>
        </div>
        
        <div className="quantity-section">
          <QuantitySelector
            initialQuantity={quantity}
            onQuantityChange={setQuantity}
            max={10}
          />
        </div>
        
        <div className="biscuit-footer">
          <span className="biscuit-price">${biscuit.price.toFixed(2)}</span>
          <button 
            className="add-to-cart-btn" 
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default BiscuitCard;