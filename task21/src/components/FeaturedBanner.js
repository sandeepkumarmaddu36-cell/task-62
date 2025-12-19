// components/FeaturedBanner.js
import React, { useState, useEffect } from 'react';

const FeaturedBanner = () => {
  const featuredOffers = [
    {
      id: 1,
      title: "Buy 2 Get 1 Free!",
      description: "On all chocolate biscuits this week",
      color: "#8b4513",
      bgColor: "#ffd9b3"
    },
    {
      id: 2,
      title: "Free Shipping",
      description: "On orders over $25",
      color: "#2c5530",
      bgColor: "#d4edda"
    },
    {
      id: 3,
      title: "New Arrival",
      description: "Try our gluten-free almond biscuits",
      color: "#155724",
      bgColor: "#c3e6cb"
    }
  ];

  const [currentOffer, setCurrentOffer] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentOffer((prev) => (prev + 1) % featuredOffers.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="featured-banner">
      <div className="banner-container">
        <div className="banner-title">✨ Special Offers</div>
        
        <div className="banner-content">
          {featuredOffers.map((offer, index) => (
            <div 
              key={offer.id}
              className={`banner-offer ${index === currentOffer ? 'active' : ''}`}
              style={{
                backgroundColor: offer.bgColor,
                color: offer.color
              }}
            >
              <h3>{offer.title}</h3>
              <p>{offer.description}</p>
            </div>
          ))}
        </div>
        
        <div className="banner-dots">
          {featuredOffers.map((_, index) => (
            <button
              key={index}
              className={`banner-dot ${index === currentOffer ? 'active' : ''}`}
              onClick={() => setCurrentOffer(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedBanner;