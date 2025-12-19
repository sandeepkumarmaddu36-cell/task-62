// Updated BiscuitList.js with view modes
import React from 'react';
import BiscuitCard from './BiscuitCard';
import BiscuitListItem from './BiscuitListItem';

const BiscuitList = ({ biscuits, addToCart, onBiscuitClick, viewMode }) => {
  return (
    <section className="biscuit-list">
      <div className="list-header">
        <h2>Our Biscuit Selection</h2>
        <div className="results-count">
          Showing {biscuits.length} of 20 products
        </div>
      </div>
      
      {biscuits.length === 0 ? (
        <div className="no-results">
          <p>No biscuits found matching your search. Try a different filter or search term.</p>
        </div>
      ) : (
        <div className={`biscuit-container ${viewMode}`}>
          {viewMode === 'grid' ? (
            <div className="biscuit-grid">
              {biscuits.map(biscuit => (
                <BiscuitCard 
                  key={biscuit.id} 
                  biscuit={biscuit} 
                  addToCart={addToCart}
                  onBiscuitClick={onBiscuitClick}
                />
              ))}
            </div>
          ) : (
            <div className="biscuit-list-view">
              {biscuits.map(biscuit => (
                <BiscuitListItem 
                  key={biscuit.id} 
                  biscuit={biscuit} 
                  addToCart={addToCart}
                  onBiscuitClick={onBiscuitClick}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default BiscuitList;