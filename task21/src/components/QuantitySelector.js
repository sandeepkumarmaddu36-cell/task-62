// components/QuantitySelector.js
import React, { useState } from 'react';

const QuantitySelector = ({ initialQuantity = 1, onQuantityChange, max = 10 }) => {
  const [quantity, setQuantity] = useState(initialQuantity);

  const handleIncrement = () => {
    if (quantity < max) {
      const newQuantity = quantity + 1;
      setQuantity(newQuantity);
      onQuantityChange(newQuantity);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      onQuantityChange(newQuantity);
    }
  };

  const handleChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    const newQuantity = Math.min(Math.max(value, 1), max);
    setQuantity(newQuantity);
    onQuantityChange(newQuantity);
  };

  return (
    <div className="quantity-selector">
      <button 
        className="quantity-btn minus" 
        onClick={handleDecrement}
        disabled={quantity <= 1}
      >
        −
      </button>
      
      <input
        type="number"
        min="1"
        max={max}
        value={quantity}
        onChange={handleChange}
        className="quantity-input"
      />
      
      <button 
        className="quantity-btn plus" 
        onClick={handleIncrement}
        disabled={quantity >= max}
      >
        +
      </button>
      
      <span className="quantity-max">Max: {max}</span>
    </div>
  );
};

export default QuantitySelector;