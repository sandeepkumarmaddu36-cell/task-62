// components/CorporateGifting.js
import React, { useState } from 'react';

const CorporateGifting = ({ addToCart }) => {
  const [companySize, setCompanySize] = useState('small');
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [customization, setCustomization] = useState({
    logo: false,
    customMessage: '',
    quantity: 50
  });

  const companySizes = {
    small: { label: 'Small (1-50 employees)', minOrder: 25, pricePerUnit: 4.99 },
    medium: { label: 'Medium (51-200 employees)', minOrder: 50, pricePerUnit: 4.49 },
    large: { label: 'Large (201+ employees)', minOrder: 100, pricePerUnit: 3.99 }
  };

  const packages = [
    {
      id: 1,
      name: "Executive Elegance",
      price: 12.99,
      description: "Premium selection for leadership teams",
      items: ["Gold-foil packaging", "Premium biscuit assortment", "Handwritten cards", "Priority shipping"],
      color: "#8b4513",
      bestFor: "C-suite executives, Board members"
    },
    {
      id: 2,
      name: "Team Appreciation",
      price: 8.99,
      description: "Perfect for employee recognition",
      items: ["Custom branded box", "Assorted favorites", "Thank you notes", "Bulk pricing"],
      color: "#d2691e",
      bestFor: "Employee rewards, Team celebrations"
    },
    {
      id: 3,
      name: "Client Delight",
      price: 10.99,
      description: "Impress clients and partners",
      items: ["Luxury gift wrapping", "Seasonal specials", "Business cards", "Express delivery"],
      color: "#a0522d",
      bestFor: "Client gifts, Partner appreciation"
    },
    {
      id: 4,
      name: "Conference Special",
      price: 6.99,
      description: "Event and conference giveaways",
      items: ["Individually wrapped", "Custom messaging", "Bulk quantities", "Event delivery"],
      color: "#cd853f",
      bestFor: "Conference swag, Trade shows"
    }
  ];

  const calculateTotal = () => {
    if (!selectedPackage) return 0;
    const basePrice = packages.find(p => p.id === selectedPackage).price;
    const quantity = customization.quantity;
    const unitPrice = companySizes[companySize].pricePerUnit;
    return (basePrice + unitPrice) * quantity;
  };

  const handleRequestQuote = () => {
    const packageName = packages.find(p => p.id === selectedPackage)?.name || 'Custom Package';
    const total = calculateTotal();
    
    const quoteDetails = {
      companySize: companySizes[companySize].label,
      package: packageName,
      quantity: customization.quantity,
      customization: customization,
      total: total
    };

    alert(`📧 Quote request sent! Our corporate team will contact you within 24 hours.\n\nEstimated total: $${total.toFixed(2)} for ${customization.quantity} units`);
    
    // Reset form
    setSelectedPackage(null);
    setCustomization({
      logo: false,
      customMessage: '',
      quantity: companySizes[companySize].minOrder
    });
  };

  return (
    <div className="corporate-gifting">
      <div className="corporate-header">
        <h2>🏢 Corporate Gifting Solutions</h2>
        <p className="subtitle">Elevate your business relationships with premium biscuit gifts</p>
      </div>

      <div className="corporate-stats">
        <div className="stat">
          <div className="stat-number">500+</div>
          <div className="stat-label">Companies Served</div>
        </div>
        <div className="stat">
          <div className="stat-number">98%</div>
          <div className="stat-label">Client Satisfaction</div>
        </div>
        <div className="stat">
          <div className="stat-number">24h</div>
          <div className="stat-label">Quote Turnaround</div>
        </div>
        <div className="stat">
          <div className="stat-number">Global</div>
          <div className="stat-label">Shipping Available</div>
        </div>
      </div>

      <div className="corporate-content">
        <div className="company-size">
          <h3>Select Company Size</h3>
          <div className="size-options">
            {Object.entries(companySizes).map(([size, info]) => (
              <div
                key={size}
                className={`size-option ${companySize === size ? 'selected' : ''}`}
                onClick={() => {
                  setCompanySize(size);
                  setCustomization(prev => ({
                    ...prev,
                    quantity: info.minOrder
                  }));
                }}
              >
                <div className="size-label">{info.label}</div>
                <div className="size-details">
                  <div>Min Order: {info.minOrder} units</div>
                  <div>From ${info.pricePerUnit.toFixed(2)}/unit</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="package-selection">
          <h3>Choose a Package</h3>
          <div className="packages-grid">
            {packages.map(pkg => (
              <div
                key={pkg.id}
                className={`package-card ${selectedPackage === pkg.id ? 'selected' : ''}`}
                style={{ borderColor: pkg.color }}
                onClick={() => setSelectedPackage(pkg.id)}
              >
                <div 
                  className="package-header"
                  style={{ backgroundColor: pkg.color }}
                >
                  <h4>{pkg.name}</h4>
                  <div className="package-price">From ${pkg.price.toFixed(2)}/unit</div>
                </div>
                <div className="package-body">
                  <p className="package-description">{pkg.description}</p>
                  <div className="package-includes">
                    <h5>Includes:</h5>
                    <ul>
                      {pkg.items.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="package-best-for">
                    <span className="best-for-label">Best for:</span>
                    <span className="best-for-value">{pkg.bestFor}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="customization-section">
          <h3>Customize Your Order</h3>
          <div className="customization-options">
            <div className="custom-option">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={customization.logo}
                  onChange={(e) => setCustomization(prev => ({ ...prev, logo: e.target.checked }))}
                />
                <span className="checkbox-custom"></span>
                Add Company Logo (+$49.99)
              </label>
              <p className="option-description">Custom foil-stamped logo on packaging</p>
            </div>

            <div className="custom-option">
              <label className="option-label">Custom Message</label>
              <textarea
                value={customization.customMessage}
                onChange={(e) => setCustomization(prev => ({ ...prev, customMessage: e.target.value }))}
                placeholder="Enter your custom message for recipients..."
                maxLength="200"
              />
              <div className="char-count">{customization.customMessage.length}/200 characters</div>
            </div>

            <div className="custom-option">
              <label className="option-label">Quantity: {customization.quantity} units</label>
              <input
                type="range"
                min={companySizes[companySize].minOrder}
                max="1000"
                step="25"
                value={customization.quantity}
                onChange={(e) => setCustomization(prev => ({ ...prev, quantity: parseInt(e.target.value) }))}
              />
              <div className="quantity-range">
                <span>{companySizes[companySize].minOrder}</span>
                <span>250</span>
                <span>500</span>
                <span>750</span>
                <span>1000+</span>
              </div>
            </div>
          </div>
        </div>

        <div className="quote-summary">
          <div className="summary-header">
            <h3>Order Summary</h3>
            <div className="summary-status">
              {selectedPackage ? 'Package Selected ✓' : 'No Package Selected'}
            </div>
          </div>
          
          {selectedPackage && (
            <div className="summary-details">
              <div className="summary-row">
                <span>Package:</span>
                <span>{packages.find(p => p.id === selectedPackage)?.name}</span>
              </div>
              <div className="summary-row">
                <span>Base Price:</span>
                <span>${packages.find(p => p.id === selectedPackage)?.price.toFixed(2)}/unit</span>
              </div>
              <div className="summary-row">
                <span>Volume Price:</span>
                <span>${companySizes[companySize].pricePerUnit.toFixed(2)}/unit</span>
              </div>
              <div className="summary-row">
                <span>Quantity:</span>
                <span>{customization.quantity} units</span>
              </div>
              {customization.logo && (
                <div className="summary-row">
                  <span>Logo Customization:</span>
                  <span>+$49.99</span>
                </div>
              )}
              <div className="summary-row total">
                <span>Estimated Total:</span>
                <span>${calculateTotal().toFixed(2)}</span>
              </div>
            </div>
          )}

          <div className="quote-actions">
            <button
              className="request-quote-btn"
              onClick={handleRequestQuote}
              disabled={!selectedPackage}
            >
              Request Custom Quote
            </button>
            <button className="contact-sales-btn">
              📞 Contact Sales Team
            </button>
          </div>
        </div>
      </div>

      <div className="corporate-benefits">
        <h3>Why Choose Our Corporate Gifting?</h3>
        <div className="benefits-grid">
          <div className="benefit">
            <div className="benefit-icon">🎯</div>
            <h4>Tailored Solutions</h4>
            <p>Custom packages for your specific needs</p>
          </div>
          <div className="benefit">
            <div className="benefit-icon">📦</div>
            <h4>Direct Shipping</h4>
            <p>Ship directly to recipients worldwide</p>
          </div>
          <div className="benefit">
            <div className="benefit-icon">🏷️</div>
            <h4>Volume Discounts</h4>
            <p>Competitive pricing for bulk orders</p>
          </div>
          <div className="benefit">
            <div className="benefit-icon">📋</div>
            <h4>Dedicated Support</h4>
            <p>Personal account manager</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CorporateGifting;