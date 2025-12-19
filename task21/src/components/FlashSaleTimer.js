// components/FlashSaleTimer.js
import React, { useState, useEffect } from 'react';

const FlashSaleTimer = ({ addToCart }) => {
  const [timeLeft, setTimeLeft] = useState(7200); // 2 hours in seconds
  const [saleActive, setSaleActive] = useState(true);

  const flashSaleItems = [
    {
      id: 201,
      name: "Honey Almond Crunch",
      originalPrice: 8.99,
      salePrice: 5.99,
      discount: 33,
      stock: 25,
      sold: 15,
      image: "https://images.unsplash.com/photo-1623334044303-241021148842?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 202,
      name: "Double Chocolate Bundle",
      originalPrice: 24.99,
      salePrice: 16.99,
      discount: 32,
      stock: 20,
      sold: 8,
      image: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 203,
      name: "Assorted Gift Box",
      originalPrice: 34.99,
      salePrice: 24.99,
      discount: 29,
      stock: 15,
      sold: 10,
      image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
  ];

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setSaleActive(false);
    }
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateProgress = (sold, stock) => {
    return (sold / stock) * 100;
  };

  const handleBuyNow = (item) => {
    addToCart(item);
    alert(`🎉 Added ${item.name} to cart! Flash sale item secured!`);
  };

  if (!saleActive) {
    return (
      <div className="flash-sale">
        <div className="sale-ended">
          <div className="ended-icon">⏰</div>
          <h2>Flash Sale Ended</h2>
          <p>Missed this sale? Subscribe to be notified of future flash sales!</p>
          <button className="notify-btn">
            Notify Me About Next Sale
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flash-sale">
      <div className="sale-header">
        <div className="sale-badge">
          <span className="badge-text">🔥 FLASH SALE</span>
          <span className="badge-timer">{formatTime(timeLeft)}</span>
        </div>
        <h2>Limited Time Offers</h2>
        <p className="sale-subtitle">Hurry! These deals end when the timer hits zero</p>
      </div>

      <div className="sale-timer">
        <div className="timer-display">
          <div className="time-segment">
            <div className="time-value">{Math.floor(timeLeft / 3600)}</div>
            <div className="time-label">Hours</div>
          </div>
          <div className="time-separator">:</div>
          <div className="time-segment">
            <div className="time-value">{Math.floor((timeLeft % 3600) / 60)}</div>
            <div className="time-label">Minutes</div>
          </div>
          <div className="time-separator">:</div>
          <div className="time-segment">
            <div className="time-value">{timeLeft % 60}</div>
            <div className="time-label">Seconds</div>
          </div>
        </div>
      </div>

      <div className="sale-items">
        {flashSaleItems.map(item => {
          const progress = calculateProgress(item.sold, item.stock);
          return (
            <div key={item.id} className="sale-item-card">
              <div className="item-image">
                <img src={item.image} alt={item.name} />
                <div className="discount-badge">-{item.discount}%</div>
              </div>
              
              <div className="item-info">
                <h3>{item.name}</h3>
                
                <div className="item-pricing">
                  <div className="original-price">${item.originalPrice.toFixed(2)}</div>
                  <div className="sale-price">${item.salePrice.toFixed(2)}</div>
                </div>
                
                <div className="stock-progress">
                  <div className="progress-header">
                    <span className="sold-text">{item.sold} sold</span>
                    <span className="stock-text">{item.stock - item.sold} left</span>
                  </div>
                  <div className="progress-bar">
                    <div 
                      className="progress-fill"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="progress-note">
                    {progress >= 80 ? 'Almost gone!' : 'Limited stock available'}
                  </div>
                </div>
                
                <button 
                  className="buy-now-btn"
                  onClick={() => handleBuyNow(item)}
                  disabled={item.sold >= item.stock}
                >
                  {item.sold >= item.stock ? 'Sold Out' : 'Buy Now'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="sale-footer">
        <div className="sale-tips">
          <div className="tip">
            <span className="tip-icon">🚚</span>
            <span>Free shipping on all flash sale items</span>
          </div>
          <div className="tip">
            <span className="tip-icon">🔄</span>
            <span>30-day return policy applies</span>
          </div>
          <div className="tip">
            <span className="tip-icon">🔒</span>
            <span>Secure checkout</span>
          </div>
        </div>
        
        <div className="sale-reminder">
          <h4>Don't Miss Out!</h4>
          <p>These prices are only available for a limited time</p>
          <button className="reminder-btn">
            ⏰ Set Reminder for Next Sale
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlashSaleTimer;