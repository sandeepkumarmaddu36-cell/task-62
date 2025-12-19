// components/SubscriptionBox.js
import React, { useState } from 'react';

const SubscriptionBox = () => {
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  
  const plans = {
    monthly: {
      name: "Monthly Delight",
      price: 24.99,
      description: "Perfect for biscuit lovers",
      features: [
        "4 assorted biscuit packs",
        "1 exclusive seasonal flavor",
        "Free recipe card",
        "Cancel anytime"
      ]
    },
    quarterly: {
      name: "Quarterly Treat",
      price: 69.99,
      originalPrice: 74.97,
      description: "Best value option",
      features: [
        "All Monthly features",
        "Free surprise gift",
        "Priority shipping",
        "Save 7%"
      ]
    },
    yearly: {
      name: "Annual Feast",
      price: 239.99,
      originalPrice: 299.88,
      description: "Ultimate biscuit experience",
      features: [
        "All Quarterly features",
        "VIP early access",
        "Free custom tin",
        "Save 20%"
      ]
    }
  };

  return (
    <div className="subscription-box">
      <div className="subscription-header">
        <h2>🎁 Biscuit Subscription Box</h2>
        <p className="subtitle">Fresh biscuits delivered to your door every month</p>
      </div>
      
      <div className="plan-selector">
        <button
          className={`plan-toggle ${selectedPlan === 'monthly' ? 'active' : ''}`}
          onClick={() => setSelectedPlan('monthly')}
        >
          Monthly
        </button>
        <button
          className={`plan-toggle ${selectedPlan === 'quarterly' ? 'active' : ''}`}
          onClick={() => setSelectedPlan('quarterly')}
        >
          Quarterly
        </button>
        <button
          className={`plan-toggle ${selectedPlan === 'yearly' ? 'active' : ''}`}
          onClick={() => setSelectedPlan('yearly')}
        >
          Yearly
        </button>
      </div>
      
      <div className="plan-card">
        <div className="plan-badge">Most Popular</div>
        <h3 className="plan-name">{plans[selectedPlan].name}</h3>
        <div className="plan-price">
          <span className="price">${plans[selectedPlan].price.toFixed(2)}</span>
          {selectedPlan !== 'monthly' && (
            <span className="billing-cycle">
              /{selectedPlan === 'quarterly' ? '3 months' : 'year'}
            </span>
          )}
        </div>
        {plans[selectedPlan].originalPrice && (
          <div className="savings">
            Save ${(plans[selectedPlan].originalPrice - plans[selectedPlan].price).toFixed(2)}
          </div>
        )}
        
        <p className="plan-description">{plans[selectedPlan].description}</p>
        
        <ul className="plan-features">
          {plans[selectedPlan].features.map((feature, index) => (
            <li key={index}>
              <span className="feature-check">✓</span>
              {feature}
            </li>
          ))}
        </ul>
        
        <button className="subscribe-btn">
          Subscribe Now
        </button>
        
        <div className="subscription-note">
          <p>📦 Free shipping on all subscription boxes</p>
          <p>🔄 Skip or cancel anytime</p>
          <p>🎁 First box includes a free gift</p>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionBox;