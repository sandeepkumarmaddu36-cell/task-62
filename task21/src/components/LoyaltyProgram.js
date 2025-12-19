// components/LoyaltyProgram.js
import React, { useState, useEffect } from 'react';
import './LoyaltyProgram.css';

const LoyaltyProgram = ({ totalSpent = 0 }) => {
  const [points, setPoints] = useState(250);
  const [tier, setTier] = useState('silver');
  const [progress, setProgress] = useState(25);

  const tiers = {
    bronze: { min: 0, max: 500, name: 'Bronze', color: '#cd7f32', multiplier: 1 },
    silver: { min: 500, max: 1500, name: 'Silver', color: '#c0c0c0', multiplier: 1.5 },
    gold: { min: 1500, max: 3000, name: 'Gold', color: '#ffd700', multiplier: 2 },
    platinum: { min: 3000, max: 5000, name: 'Platinum', color: '#e5e4e2', multiplier: 3 }
  };

  const rewards = [
    { id: 1, name: 'Free Shipping', points: 100, description: 'Free shipping on your next order' },
    { id: 2, name: 'Biscuit Sampler', points: 200, description: 'Free sampler pack with 6 varieties' },
    { id: 3, name: 'Custom Tin', points: 350, description: 'Personalized biscuit tin' },
    { id: 4, name: 'Monthly Box', points: 500, description: 'Free monthly subscription box' }
  ];

  useEffect(() => {
    // Calculate tier based on total spent
    const spent = totalSpent || 0;
    let currentTier = 'bronze';
    let currentProgress = 0;

    if (spent >= tiers.platinum.min) {
      currentTier = 'platinum';
      currentProgress = 100;
    } else if (spent >= tiers.gold.min) {
      currentTier = 'gold';
      currentProgress = ((spent - tiers.gold.min) / (tiers.platinum.min - tiers.gold.min)) * 100;
    } else if (spent >= tiers.silver.min) {
      currentTier = 'silver';
      currentProgress = ((spent - tiers.silver.min) / (tiers.gold.min - tiers.silver.min)) * 100;
    } else {
      currentTier = 'bronze';
      currentProgress = (spent / tiers.silver.min) * 100;
    }

    setTier(currentTier);
    setProgress(Math.min(100, Math.max(0, currentProgress)));
    setPoints(Math.floor(spent * 10));
  }, [totalSpent]);

  const redeemReward = (rewardId) => {
    const reward = rewards.find(r => r.id === rewardId);
    if (points >= reward.points) {
      setPoints(prev => prev - reward.points);
      alert(`🎉 You've redeemed "${reward.name}"! Check your email for details.`);
    } else {
      alert(`You need ${reward.points - points} more points to redeem this reward.`);
    }
  };

  return (
    <div className="loyalty-program">
      <div className="loyalty-header">
        <h2>🏆 Loyalty Program</h2>
        <p className="subtitle">Earn points with every purchase and unlock exclusive rewards</p>
      </div>

      <div className="loyalty-stats">
        <div className="stat-card">
          <div className="stat-value">{points}</div>
          <div className="stat-label">Points</div>
          <div className="stat-note">10 points per $1 spent</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value tier-display" style={{ color: tiers[tier].color }}>
            {tiers[tier].name}
          </div>
          <div className="stat-label">Current Tier</div>
          <div className="stat-note">{tiers[tier].multiplier}x points multiplier</div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">${totalSpent.toFixed(2)}</div>
          <div className="stat-label">Total Spent</div>
          <div className="stat-note">Lifetime purchases</div>
        </div>
      </div>

      <div className="tier-progress">
        <h3>Progress to Next Tier</h3>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ 
              width: `${progress}%`,
              backgroundColor: tiers[tier].color 
            }}
          />
        </div>
        <div className="tier-labels">
          {Object.values(tiers).map((t, index) => (
            <div key={t.name} className="tier-label">
              <div className="tier-dot" style={{ backgroundColor: t.color }} />
              <div className="tier-name">{t.name}</div>
              <div className="tier-threshold">${t.min}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="rewards-section">
        <h3>Available Rewards</h3>
        <div className="rewards-grid">
          {rewards.map(reward => (
            <div key={reward.id} className="reward-card">
              <div className="reward-header">
                <div className="reward-name">{reward.name}</div>
                <div className="reward-points">{reward.points} pts</div>
              </div>
              <p className="reward-description">{reward.description}</p>
              <button
                className={`redeem-btn ${points >= reward.points ? 'available' : 'locked'}`}
                onClick={() => redeemReward(reward.id)}
                disabled={points < reward.points}
              >
                {points >= reward.points ? 'Redeem Now' : `Need ${reward.points - points} more pts`}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="how-it-works">
        <h3>How It Works</h3>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h4>Earn Points</h4>
            <p>Get 10 points for every $1 spent</p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h4>Level Up</h4>
            <p>Advance through tiers for better rewards</p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h4>Redeem Rewards</h4>
            <p>Exchange points for exclusive benefits</p>
          </div>
          <div className="step">
            <div className="step-number">4</div>
            <h4>Special Perks</h4>
            <p>Higher tiers earn points faster</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoyaltyProgram;