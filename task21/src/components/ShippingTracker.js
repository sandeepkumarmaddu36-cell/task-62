// components/ShippingTracker.js
import React, { useState, useEffect } from 'react';

const ShippingTracker = () => {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [trackingData, setTrackingData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Mock tracking data
  const mockTrackingData = [
    {
      trackingNumber: 'BD123456789',
      status: 'delivered',
      estimatedDelivery: '2024-01-18',
      recipient: 'John Smith',
      address: '123 Main St, New York, NY',
      items: ['Classic Butter Cookie', 'Chocolate Chip Delight'],
      history: [
        { date: '2024-01-15 10:30', status: 'Order Placed', location: 'Online Store' },
        { date: '2024-01-15 14:15', status: 'Processing', location: 'Warehouse' },
        { date: '2024-01-16 09:00', status: 'Shipped', location: 'Sweet City' },
        { date: '2024-01-17 16:30', status: 'Out for Delivery', location: 'New York, NY' },
        { date: '2024-01-18 11:15', status: 'Delivered', location: 'Front Door' }
      ]
    },
    {
      trackingNumber: 'BD987654321',
      status: 'in_transit',
      estimatedDelivery: '2024-01-20',
      recipient: 'Sarah Johnson',
      address: '456 Oak Ave, Boston, MA',
      items: ['Gluten-Free Almond', 'Oatmeal Raisin Cookie'],
      history: [
        { date: '2024-01-16 09:15', status: 'Order Placed', location: 'Online Store' },
        { date: '2024-01-16 13:45', status: 'Processing', location: 'Warehouse' },
        { date: '2024-01-17 11:30', status: 'Shipped', location: 'Sweet City' },
        { date: '2024-01-18 08:15', status: 'In Transit', location: 'Springfield, MA' }
      ]
    }
  ];

  const handleTrack = () => {
    if (!trackingNumber.trim()) {
      alert('Please enter a tracking number');
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const foundData = mockTrackingData.find(
        data => data.trackingNumber === trackingNumber.toUpperCase()
      );
      
      if (foundData) {
        setTrackingData(foundData);
      } else {
        alert('Tracking number not found. Please check and try again.');
      }
      
      setIsLoading(false);
    }, 1000);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'delivered': return '#34c759';
      case 'in_transit': return '#007aff';
      case 'processing': return '#ff9500';
      default: return '#8e8e93';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'delivered': return 'Delivered';
      case 'in_transit': return 'In Transit';
      case 'processing': return 'Processing';
      default: return 'Unknown';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString + 'T12:00:00');
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="shipping-tracker">
      <div className="tracker-header">
        <h2>📦 Shipping Tracker</h2>
        <p className="subtitle">Track your biscuit order in real-time</p>
      </div>

      <div className="tracker-input">
        <div className="input-group">
          <input
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            placeholder="Enter tracking number (e.g., BD123456789)"
            onKeyPress={(e) => e.key === 'Enter' && handleTrack()}
          />
          <button 
            className="track-btn"
            onClick={handleTrack}
            disabled={isLoading}
          >
            {isLoading ? 'Tracking...' : 'Track Order'}
          </button>
        </div>
        <p className="input-note">Tracking numbers start with "BD" followed by 9 digits</p>
      </div>

      {trackingData ? (
        <div className="tracking-results">
          <div className="tracking-summary">
            <div className="summary-card">
              <div className="summary-header">
                <div className="tracking-number-display">
                  Tracking #: {trackingData.trackingNumber}
                </div>
                <div 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(trackingData.status) }}
                >
                  {getStatusText(trackingData.status)}
                </div>
              </div>

              <div className="summary-details">
                <div className="detail-row">
                  <span className="detail-label">Estimated Delivery:</span>
                  <span className="detail-value">{formatDate(trackingData.estimatedDelivery)}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Recipient:</span>
                  <span className="detail-value">{trackingData.recipient}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Delivery Address:</span>
                  <span className="detail-value">{trackingData.address}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Items:</span>
                  <span className="detail-value">
                    {trackingData.items.join(', ')}
                  </span>
                </div>
              </div>
            </div>

            <div className="delivery-progress">
              <h3>Delivery Progress</h3>
              <div className="progress-bar">
                {trackingData.history.map((step, index) => {
                  const stepPercentage = ((index + 1) / trackingData.history.length) * 100;
                  return (
                    <div key={index} className="progress-step">
                      <div 
                        className={`step-dot ${index < trackingData.history.length - 1 ? 'completed' : ''}`}
                        style={{ left: `${stepPercentage}%` }}
                      />
                      <div 
                        className="step-label"
                        style={{ left: `${stepPercentage}%` }}
                      >
                        {step.status}
                      </div>
                    </div>
                  );
                })}
                <div className="progress-line">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${((trackingData.history.length - 1) / trackingData.history.length) * 100}%`
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="tracking-history">
            <h3>Tracking History</h3>
            <div className="history-timeline">
              {trackingData.history.map((event, index) => (
                <div key={index} className="timeline-event">
                  <div className="event-dot" />
                  <div className="event-content">
                    <div className="event-header">
                      <span className="event-status">{event.status}</span>
                      <span className="event-date">{event.date}</span>
                    </div>
                    <div className="event-location">{event.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="tracking-actions">
            <button className="action-btn">
              📧 Email Tracking Updates
            </button>
            <button className="action-btn">
              📱 Get SMS Updates
            </button>
            <button className="action-btn">
              🖨️ Print Tracking
            </button>
            <button className="action-btn" onClick={() => setTrackingData(null)}>
              Track Another Package
            </button>
          </div>
        </div>
      ) : (
        <div className="tracking-examples">
          <h3>Example Tracking Numbers</h3>
          <div className="examples-grid">
            {mockTrackingData.map((example, index) => (
              <div key={index} className="example-card">
                <div className="example-number">{example.trackingNumber}</div>
                <div className="example-status">
                  Status: <span style={{ color: getStatusColor(example.status) }}>
                    {getStatusText(example.status)}
                  </span>
                </div>
                <button
                  className="try-example-btn"
                  onClick={() => {
                    setTrackingNumber(example.trackingNumber);
                    handleTrack();
                  }}
                >
                  Try This Example
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="shipping-info">
        <h3>Shipping Information</h3>
        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon">🚚</div>
            <h4>Standard Shipping</h4>
            <p>3-5 business days</p>
            <p className="info-note">Free on orders over $25</p>
          </div>
          <div className="info-card">
            <div className="info-icon">⚡</div>
            <h4>Express Shipping</h4>
            <p>1-2 business days</p>
            <p className="info-note">$7.99 flat rate</p>
          </div>
          <div className="info-card">
            <div className="info-icon">📅</div>
            <h4>Processing Time</h4>
            <p>24-48 hours</p>
            <p className="info-note">Orders placed before 2 PM</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🌍</div>
            <h4>International</h4>
            <p>7-14 business days</p>
            <p className="info-note">Available worldwide</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingTracker;