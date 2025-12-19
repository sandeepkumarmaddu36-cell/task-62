// components/BiscuitListItem.js
import React, { useState } from 'react';
import QuantitySelector from './QuantitySelector';

const BiscuitListItem = ({ biscuit, addToCart, onBiscuitClick }) => {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(biscuit, quantity);
    setQuantity(1);
  };

  return (
    <div className="biscuit-list-item" onClick={() => onBiscuitClick(biscuit)}>
      <div className="list-item-image">
        <img src={biscuit.image} alt={biscuit.name} />
      </div>
      
      <div className="list-item-info">
        <div className="list-item-header">
          <h3>{biscuit.name}</h3>
          <div className="list-item-meta">
            <span className="item-type">{biscuit.type}</span>
            <span className="item-rating">⭐ {biscuit.rating}</span>
          </div>
        </div>
        
        <p className="list-item-description">{biscuit.description}</p>
        
        {biscuit.tags && (
          <div className="list-item-tags">
            {biscuit.tags.map((tag, index) => (
              <span key={index} className="item-tag">#{tag}</span>
            ))}
          </div>
        )}
        
        <div className="list-item-footer">
          <div className="list-item-pricing">
            <span className="list-item-price">${biscuit.price.toFixed(2)}</span>
            {biscuit.calories && (
              <span className="item-calories">{biscuit.calories} cal</span>
            )}
          </div>
          
          <div className="list-item-actions">
            <div className="list-quantity">
              <QuantitySelector
                initialQuantity={quantity}
                onQuantityChange={setQuantity}
                max={10}
              />
            </div>
            <button 
              className="list-add-to-cart" 
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiscuitListItem;