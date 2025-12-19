// components/Filter.js
import React from 'react';

const Filter = ({ currentFilter, onFilterChange }) => {
  const filterOptions = [
    { id: 'all', label: 'All Biscuits' },
    { id: 'sweet', label: 'Sweet' },
    { id: 'savory', label: 'Savory' },
    { id: 'chocolate', label: 'Chocolate' },
    { id: 'gluten-free', label: 'Gluten Free' }
  ];

  return (
    <div className="filter-section">
      <h3>Filter by Type:</h3>
      <div className="filter-buttons">
        {filterOptions.map(option => (
          <button
            key={option.id}
            className={`filter-btn ${currentFilter === option.id ? 'active' : ''}`}
            onClick={() => onFilterChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filter;