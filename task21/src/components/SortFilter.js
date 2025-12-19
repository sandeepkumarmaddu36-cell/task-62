// components/SortFilter.js
import React from 'react';

const SortFilter = ({ sortBy, onSortChange, viewMode, onViewChange }) => {
  return (
    <div className="sort-filter">
      <div className="sort-options">
        <label>Sort by:</label>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="popular">Most Popular</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>
      
      <div className="view-options">
        <label>View:</label>
        <button 
          className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
          onClick={() => onViewChange('grid')}
        >
          ⏹️ Grid
        </button>
        <button 
          className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
          onClick={() => onViewChange('list')}
        >
          📄 List
        </button>
      </div>
      
      <div className="product-count">
        <span className="count-badge">{20} products</span>
        <span className="filter-info">Showing all biscuits</span>
      </div>
    </div>
  );
};

export default SortFilter;