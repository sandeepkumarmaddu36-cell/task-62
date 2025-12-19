// components/BiscuitSubscriptionManager.js
import React, { useState } from 'react';
import './BiscuitSubscriptionManager.css';

const BiscuitSubscriptionManager = () => {
  const [activeTab, setActiveTab] = useState('manage');
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 'sub-001',
      name: "Monthly Delight Box",
      status: "active",
      nextDelivery: "2024-03-15",
      frequency: "monthly",
      price: 24.99,
      items: ["Classic Butter", "Chocolate Chip", "Seasonal Special"],
      preferences: {
        allergies: ["nuts"],
        flavorProfile: "sweet",
        quantity: "standard"
      },
      billingDate: "2024-03-01",
      deliveryAddress: "123 Main St, Sweet City, SC 12345"
    },
    {
      id: 'sub-002',
      name: "Quarterly Treat Box",
      status: "paused",
      nextDelivery: "2024-04-15",
      frequency: "quarterly",
      price: 69.99,
      items: ["Gluten-Free Almond", "Savory Cheese", "Lemon Zest"],
      preferences: {
        allergies: ["gluten"],
        flavorProfile: "mixed",
        quantity: "large"
      },
      billingDate: "2024-04-01",
      deliveryAddress: "123 Main St, Sweet City, SC 12345"
    }
  ]);

  const availablePlans = [
    {
      id: 'monthly',
      name: "Monthly Delight",
      price: 24.99,
      description: "Perfect for regular biscuit lovers",
      features: ["4 biscuit varieties", "Free shipping", "Cancel anytime"]
    },
    {
      id: 'quarterly',
      name: "Quarterly Treat",
      price: 69.99,
      description: "Best value with surprise gifts",
      features: ["All Monthly features", "+1 surprise gift", "Priority shipping"]
    },
    {
      id: 'yearly',
      name: "Annual Feast",
      price: 239.99,
      description: "Ultimate biscuit experience",
      features: ["All Quarterly features", "VIP early access", "Free custom tin"]
    }
  ];

  const biscuitOptions = [
    { id: 1, name: "Classic Butter", category: "sweet" },
    { id: 2, name: "Chocolate Chip", category: "chocolate" },
    { id: 3, name: "Savory Cheese", category: "savory" },
    { id: 4, name: "Gluten-Free Almond", category: "gluten-free" },
    { id: 5, name: "Lemon Zest", category: "sweet" },
    { id: 6, name: "Ginger Snap", category: "spicy" },
    { id: 7, name: "Oatmeal Raisin", category: "sweet" },
    { id: 8, name: "Everything Bagel", category: "savory" }
  ];

  const [newSubscription, setNewSubscription] = useState({
    plan: 'monthly',
    selectedBiscuits: [1, 2],
    preferences: {
      allergies: [],
      flavorProfile: 'mixed',
      quantity: 'standard'
    },
    deliveryAddress: '',
    frequency: 'monthly',
    startDate: new Date().toISOString().split('T')[0]
  });

  const handleUpdateSubscription = (subscriptionId, updates) => {
    setSubscriptions(subs =>
      subs.map(sub =>
        sub.id === subscriptionId ? { ...sub, ...updates } : sub
      )
    );
    alert("Subscription updated successfully!");
  };

  const handlePauseSubscription = (subscriptionId) => {
    setSubscriptions(subs =>
      subs.map(sub =>
        sub.id === subscriptionId 
          ? { 
              ...sub, 
              status: sub.status === 'paused' ? 'active' : 'paused',
              nextDelivery: sub.status === 'paused' 
                ? new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
                : sub.nextDelivery
            } 
          : sub
      )
    );
  };

  const handleCancelSubscription = (subscriptionId) => {
    if (window.confirm("Are you sure you want to cancel this subscription?")) {
      setSubscriptions(subs => subs.filter(sub => sub.id !== subscriptionId));
      alert("Subscription cancelled successfully.");
    }
  };

  const handleSkipDelivery = (subscriptionId) => {
    const subscription = subscriptions.find(sub => sub.id === subscriptionId);
    const nextDate = new Date(subscription.nextDelivery);
    nextDate.setMonth(nextDate.getMonth() + 1);
    
    handleUpdateSubscription(subscriptionId, {
      nextDelivery: nextDate.toISOString().split('T')[0],
      status: 'skipped'
    });
  };

  const handleCreateSubscription = () => {
    const newSub = {
      id: `sub-${Date.now()}`,
      name: `${availablePlans.find(p => p.id === newSubscription.plan).name} Box`,
      status: "active",
      nextDelivery: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      frequency: newSubscription.frequency,
      price: availablePlans.find(p => p.id === newSubscription.plan).price,
      items: newSubscription.selectedBiscuits.map(id => 
        biscuitOptions.find(b => b.id === id).name
      ),
      preferences: newSubscription.preferences,
      billingDate: new Date().toISOString().split('T')[0],
      deliveryAddress: newSubscription.deliveryAddress || "123 Main St, Sweet City, SC 12345"
    };

    setSubscriptions([...subscriptions, newSub]);
    setNewSubscription({
      plan: 'monthly',
      selectedBiscuits: [1, 2],
      preferences: {
        allergies: [],
        flavorProfile: 'mixed',
        quantity: 'standard'
      },
      deliveryAddress: '',
      frequency: 'monthly',
      startDate: new Date().toISOString().split('T')[0]
    });
    
    setActiveTab('manage');
    alert("🎉 New subscription created successfully!");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="subscription-manager">
      <div className="manager-header">
        <h2>📦 My Subscription Boxes</h2>
        <p className="subtitle">Manage your biscuit subscriptions with ease</p>
      </div>

      <div className="manager-tabs">
        <button 
          className={`tab-btn ${activeTab === 'manage' ? 'active' : ''}`}
          onClick={() => setActiveTab('manage')}
        >
          📋 Manage Subscriptions
        </button>
        <button 
          className={`tab-btn ${activeTab === 'create' ? 'active' : ''}`}
          onClick={() => setActiveTab('create')}
        >
          🎁 Create New Subscription
        </button>
        <button 
          className={`tab-btn ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          📊 Subscription History
        </button>
      </div>

      {activeTab === 'manage' && (
        <div className="subscriptions-list">
          {subscriptions.length === 0 ? (
            <div className="no-subscriptions">
              <div className="empty-icon">📭</div>
              <h3>No Active Subscriptions</h3>
              <p>You don't have any active subscriptions yet.</p>
              <button 
                className="create-first-btn"
                onClick={() => setActiveTab('create')}
              >
                Create Your First Subscription
              </button>
            </div>
          ) : (
            <>
              <div className="subscriptions-summary">
                <div className="summary-card">
                  <div className="summary-icon">📦</div>
                  <div className="summary-value">{subscriptions.length}</div>
                  <div className="summary-label">Active Boxes</div>
                </div>
                <div className="summary-card">
                  <div className="summary-icon">🗓️</div>
                  <div className="summary-value">
                    {formatDate(subscriptions[0]?.nextDelivery || new Date())}
                  </div>
                  <div className="summary-label">Next Delivery</div>
                </div>
                <div className="summary-card">
                  <div className="summary-icon">💰</div>
                  <div className="summary-value">
                    ${subscriptions.reduce((sum, sub) => sum + sub.price, 0).toFixed(2)}
                  </div>
                  <div className="summary-label">Monthly Total</div>
                </div>
              </div>

              {subscriptions.map(subscription => (
                <div key={subscription.id} className="subscription-card">
                  <div className="subscription-header">
                    <div className="subscription-title">
                      <h3>{subscription.name}</h3>
                      <span className={`status-badge ${subscription.status}`}>
                        {subscription.status.charAt(0).toUpperCase() + subscription.status.slice(1)}
                      </span>
                    </div>
                    <div className="subscription-price">${subscription.price.toFixed(2)}</div>
                  </div>

                  <div className="subscription-details">
                    <div className="detail-row">
                      <span className="detail-label">Next Delivery:</span>
                      <span className="detail-value">{formatDate(subscription.nextDelivery)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Frequency:</span>
                      <span className="detail-value">
                        {subscription.frequency.charAt(0).toUpperCase() + subscription.frequency.slice(1)}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Items:</span>
                      <span className="detail-value">{subscription.items.join(', ')}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Delivery Address:</span>
                      <span className="detail-value">{subscription.deliveryAddress}</span>
                    </div>
                  </div>

                  <div className="subscription-preferences">
                    <h4>Your Preferences</h4>
                    <div className="preferences-tags">
                      <span className="preference-tag">
                        Allergies: {subscription.preferences.allergies.join(', ') || 'None'}
                      </span>
                      <span className="preference-tag">
                        Flavor: {subscription.preferences.flavorProfile}
                      </span>
                      <span className="preference-tag">
                        Quantity: {subscription.preferences.quantity}
                      </span>
                    </div>
                  </div>

                  <div className="subscription-actions">
                    <button 
                      className={`action-btn ${subscription.status === 'paused' ? 'resume' : 'pause'}`}
                      onClick={() => handlePauseSubscription(subscription.id)}
                    >
                      {subscription.status === 'paused' ? '▶️ Resume' : '⏸️ Pause'}
                    </button>
                    <button 
                      className="action-btn skip"
                      onClick={() => handleSkipDelivery(subscription.id)}
                    >
                      ⏭️ Skip Next Delivery
                    </button>
                    <button 
                      className="action-btn edit"
                      onClick={() => {
                        setNewSubscription({
                          plan: subscription.frequency === 'monthly' ? 'monthly' : 
                                subscription.frequency === 'quarterly' ? 'quarterly' : 'yearly',
                          selectedBiscuits: subscription.items.map(name => 
                            biscuitOptions.find(b => b.name === name)?.id || 1
                          ),
                          preferences: subscription.preferences,
                          deliveryAddress: subscription.deliveryAddress,
                          frequency: subscription.frequency,
                          startDate: new Date().toISOString().split('T')[0]
                        });
                        setActiveTab('create');
                      }}
                    >
                      ✏️ Edit Preferences
                    </button>
                    <button 
                      className="action-btn cancel"
                      onClick={() => handleCancelSubscription(subscription.id)}
                    >
                      🗑️ Cancel Subscription
                    </button>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      )}

      {activeTab === 'create' && (
        <div className="create-subscription">
          <div className="create-header">
            <h3>Create New Subscription</h3>
            <p>Customize your perfect biscuit subscription box</p>
          </div>

          <div className="create-steps">
            <div className="step active">1. Choose Plan</div>
            <div className="step">2. Select Biscuits</div>
            <div className="step">3. Set Preferences</div>
            <div className="step">4. Review & Confirm</div>
          </div>

          <div className="create-content">
            <div className="plan-selection">
              <h4>Step 1: Choose Your Subscription Plan</h4>
              <div className="plans-grid">
                {availablePlans.map(plan => (
                  <div
                    key={plan.id}
                    className={`plan-card ${newSubscription.plan === plan.id ? 'selected' : ''}`}
                    onClick={() => setNewSubscription(prev => ({ ...prev, plan: plan.id }))}
                  >
                    <div className="plan-header">
                      <h5>{plan.name}</h5>
                      <div className="plan-price">${plan.price.toFixed(2)}</div>
                    </div>
                    <p className="plan-description">{plan.description}</p>
                    <ul className="plan-features">
                      {plan.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="biscuit-selection">
              <h4>Step 2: Select Your Biscuits</h4>
              <p className="selection-note">Choose 3-5 biscuits for your subscription box</p>
              <div className="biscuits-grid">
                {biscuitOptions.map(biscuit => (
                  <div
                    key={biscuit.id}
                    className={`biscuit-selector ${
                      newSubscription.selectedBiscuits.includes(biscuit.id) ? 'selected' : ''
                    }`}
                    onClick={() => {
                      const newSelected = [...newSubscription.selectedBiscuits];
                      if (newSelected.includes(biscuit.id)) {
                        setNewSubscription(prev => ({
                          ...prev,
                          selectedBiscuits: newSelected.filter(id => id !== biscuit.id)
                        }));
                      } else if (newSelected.length < 5) {
                        setNewSubscription(prev => ({
                          ...prev,
                          selectedBiscuits: [...newSelected, biscuit.id]
                        }));
                      }
                    }}
                  >
                    <div className="selector-icon">
                      {biscuit.category === 'sweet' ? '🍪' :
                       biscuit.category === 'chocolate' ? '🍫' :
                       biscuit.category === 'savory' ? '🧀' : '🌾'}
                    </div>
                    <div className="selector-name">{biscuit.name}</div>
                    <div className="selector-category">{biscuit.category}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="preferences-selection">
              <h4>Step 3: Set Your Preferences</h4>
              
              <div className="preference-group">
                <label>Allergies & Restrictions</label>
                <div className="checkbox-group">
                  {['nuts', 'gluten', 'dairy', 'eggs', 'soy'].map(allergy => (
                    <label key={allergy} className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={newSubscription.preferences.allergies.includes(allergy)}
                        onChange={(e) => {
                          const newAllergies = e.target.checked
                            ? [...newSubscription.preferences.allergies, allergy]
                            : newSubscription.preferences.allergies.filter(a => a !== allergy);
                          setNewSubscription(prev => ({
                            ...prev,
                            preferences: { ...prev.preferences, allergies: newAllergies }
                          }));
                        }}
                      />
                      <span className="checkbox-text">{allergy.charAt(0).toUpperCase() + allergy.slice(1)}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="preference-group">
                <label>Preferred Flavor Profile</label>
                <div className="radio-group">
                  {['sweet', 'savory', 'mixed'].map(profile => (
                    <label key={profile} className="radio-label">
                      <input
                        type="radio"
                        name="flavorProfile"
                        value={profile}
                        checked={newSubscription.preferences.flavorProfile === profile}
                        onChange={(e) =>
                          setNewSubscription(prev => ({
                            ...prev,
                            preferences: { ...prev.preferences, flavorProfile: e.target.value }
                          }))
                        }
                      />
                      <span className="radio-text">{profile.charAt(0).toUpperCase() + profile.slice(1)}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="preference-group">
                <label>Box Size</label>
                <select
                  value={newSubscription.preferences.quantity}
                  onChange={(e) =>
                    setNewSubscription(prev => ({
                      ...prev,
                      preferences: { ...prev.preferences, quantity: e.target.value }
                    }))
                  }
                >
                  <option value="small">Small (6 biscuits)</option>
                  <option value="standard">Standard (12 biscuits)</option>
                  <option value="large">Large (24 biscuits)</option>
                  <option value="family">Family (36 biscuits)</option>
                </select>
              </div>

              <div className="preference-group">
                <label>Delivery Frequency</label>
                <select
                  value={newSubscription.frequency}
                  onChange={(e) =>
                    setNewSubscription(prev => ({ ...prev, frequency: e.target.value }))
                  }
                >
                  <option value="monthly">Monthly</option>
                  <option value="bimonthly">Every 2 Months</option>
                  <option value="quarterly">Quarterly</option>
                </select>
              </div>

              <div className="preference-group">
                <label>Delivery Address</label>
                <textarea
                  value={newSubscription.deliveryAddress}
                  onChange={(e) =>
                    setNewSubscription(prev => ({ ...prev, deliveryAddress: e.target.value }))
                  }
                  placeholder="Enter your delivery address..."
                  rows="3"
                />
              </div>
            </div>
          </div>

          <div className="create-summary">
            <h4>Subscription Summary</h4>
            <div className="summary-details">
              <div className="summary-row">
                <span>Plan:</span>
                <span>{availablePlans.find(p => p.id === newSubscription.plan)?.name}</span>
              </div>
              <div className="summary-row">
                <span>Selected Biscuits:</span>
                <span>{newSubscription.selectedBiscuits.length} biscuits</span>
              </div>
              <div className="summary-row">
                <span>Frequency:</span>
                <span>{newSubscription.frequency}</span>
              </div>
              <div className="summary-row">
                <span>First Delivery:</span>
                <span>{formatDate(newSubscription.startDate)}</span>
              </div>
              <div className="summary-row total">
                <span>Monthly Cost:</span>
                <span>${availablePlans.find(p => p.id === newSubscription.plan)?.price.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="create-actions">
            <button className="back-btn" onClick={() => setActiveTab('manage')}>
              ← Back to Subscriptions
            </button>
            <button className="create-btn" onClick={handleCreateSubscription}>
              Create Subscription
            </button>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="subscription-history">
          <h3>Subscription History</h3>
          <div className="history-filters">
            <button className="filter-btn active">All</button>
            <button className="filter-btn">Delivered</button>
            <button className="filter-btn">Skipped</button>
            <button className="filter-btn">Cancelled</button>
          </div>

          <div className="history-timeline">
            <div className="timeline-item">
              <div className="timeline-date">March 15, 2024</div>
              <div className="timeline-content">
                <div className="timeline-title">Monthly Delight Box Delivered</div>
                <div className="timeline-items">Classic Butter, Chocolate Chip, Seasonal Special</div>
                <div className="timeline-status">✅ Delivered</div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">February 15, 2024</div>
              <div className="timeline-content">
                <div className="timeline-title">Monthly Delight Box Delivered</div>
                <div className="timeline-items">Gluten-Free Almond, Savory Cheese, Lemon Zest</div>
                <div className="timeline-status">✅ Delivered</div>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-date">January 15, 2024</div>
              <div className="timeline-content">
                <div className="timeline-title">Monthly Delight Box Skipped</div>
                <div className="timeline-status">⏭️ Skipped by Customer</div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="subscription-benefits">
        <h3>🌟 Subscription Benefits</h3>
        <div className="benefits-grid">
          <div className="benefit-card">
            <div className="benefit-icon">🚚</div>
            <h4>Free Shipping</h4>
            <p>Always free delivery on subscription boxes</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🎁</div>
            <h4>Exclusive Gifts</h4>
            <p>Special gifts and surprises in every box</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">🔄</div>
            <h4>Flexible Changes</h4>
            <p>Change preferences anytime, skip or cancel</p>
          </div>
          <div className="benefit-card">
            <div className="benefit-icon">💰</div>
            <h4>Save 20%</h4>
            <p>Best prices compared to single purchases</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiscuitSubscriptionManager;