// components/BiscuitDetailModal.js
import React from 'react';

const BiscuitDetailModal = ({ biscuit, isOpen, onClose, addToCart }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div className="modal-body">
          <div className="modal-image">
            <img src={biscuit.image} alt={biscuit.name} />
          </div>
          
          <div className="modal-info">
            <h2>{biscuit.name}</h2>
            <div className="modal-meta">
              <span className="modal-type">{biscuit.type}</span>
              <span className="modal-rating">⭐ {biscuit.rating}</span>
            </div>
            
            <p className="modal-description">{biscuit.description}</p>
            
            <div className="modal-nutrition">
              <h3>Nutrition Information</h3>
              <div className="nutrition-grid">
                <div className="nutrition-item">
                  <span>Calories</span>
                  <span>150 kcal</span>
                </div>
                <div className="nutrition-item">
                  <span>Fat</span>
                  <span>8g</span>
                </div>
                <div className="nutrition-item">
                  <span>Sugar</span>
                  <span>12g</span>
                </div>
                <div className="nutrition-item">
                  <span>Protein</span>
                  <span>2g</span>
                </div>
              </div>
            </div>
            
            <div className="modal-allergens">
              <h3>Allergens</h3>
              <p>Contains: Wheat, Milk {biscuit.type === 'gluten-free' ? '' : ', Gluten'}</p>
            </div>
            
            <div className="modal-actions">
              <div className="modal-price">${biscuit.price.toFixed(2)}</div>
              <button 
                className="modal-add-to-cart"
                onClick={() => {
                  addToCart(biscuit);
                  onClose();
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiscuitDetailModal;