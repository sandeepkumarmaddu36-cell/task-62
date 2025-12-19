// components/Header.js
import React from 'react';
import Navbar from './Navbar';

const Header = ({ cartCount, toggleCart }) => {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <h1>🍪 Biscuit Delights</h1>
        </div>

        <Navbar />

        <button className="cart-button" onClick={toggleCart}>
          🛒 Cart <span className="cart-count">{cartCount}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
