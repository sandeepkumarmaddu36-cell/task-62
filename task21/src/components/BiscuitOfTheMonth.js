// components/BiscuitOfTheMonth.js
import React, { useState, useEffect } from 'react';
import './BiscuitOfTheMonth.css';

const BiscuitOfTheMonth = ({ addToCart }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [previousWinner, setPreviousWinner] = useState(null);
  const [votes, setVotes] = useState({});
  const [userVoted, setUserVoted] = useState(false);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const biscuitCandidates = [
    {
      id: 1,
      name: "Peppermint Cocoa Crunch",
      description: "Rich cocoa biscuits with peppermint pieces and white chocolate drizzle",
      creator: "Sarah Chen",
      story: "Inspired by cozy winter evenings with hot chocolate",
      price: 5.99,
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      color: "#d32f2f"
    },
    {
      id: 2,
      name: "Mango Coconut Bliss",
      description: "Tropical mango-infused biscuits with toasted coconut flakes",
      creator: "James Wilson",
      story: "Created during a vacation in Thailand",
      price: 6.49,
      image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      color: "#ff9800"
    },
    {
      id: 3,
      name: "Rose & Pistachio Delight",
      description: "Delicate rose-flavored biscuits with crushed pistachios",
      creator: "Chef Marco",
      story: "Inspired by Persian cuisine and floral gardens",
      price: 6.99,
      image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      color: "#e91e63"
    },
    {
      id: 4,
      name: "Salted Caramel Pretzel",
      description: "Buttery pretzel biscuits with salted caramel swirl",
      creator: "Emily Rodriguez",
      story: "A sweet and savory combination created for movie nights",
      price: 5.79,
      image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60",
      color: "#795548"
    }
  ];

  useEffect(() => {
    // Load previous month's winner
    const previousMonth = (currentMonth - 1 + 12) % 12;
    const winner = {
      month: months[previousMonth],
      biscuit: biscuitCandidates[previousMonth % 4],
      votes: 1250 + Math.floor(Math.random() * 500)
    };
    setPreviousWinner(winner);

    // Initialize votes
    const initialVotes = {};
    biscuitCandidates.forEach(biscuit => {
      initialVotes[biscuit.id] = Math.floor(Math.random() * 500) + 200;
    });
    setVotes(initialVotes);
  }, [currentMonth]);

  const handleVote = (biscuitId) => {
    if (!userVoted) {
      setVotes(prev => ({
        ...prev,
        [biscuitId]: prev[biscuitId] + 1
      }));
      setUserVoted(true);
      alert("🎉 Thanks for voting! Your vote has been counted.");
    } else {
      alert("You've already voted this month!");
    }
  };

  const getLeadingBiscuit = () => {
    return Object.entries(votes).sort(([,a], [,b]) => b - a)[0];
  };

  const handleMonthChange = (direction) => {
    setCurrentMonth(prev => {
      const newMonth = direction === 'next' 
        ? (prev + 1) % 12 
        : (prev - 1 + 12) % 12;
      return newMonth;
    });
    setUserVoted(false);
  };

  const leadingBiscuit = getLeadingBiscuit();
  const totalVotes = Object.values(votes).reduce((a, b) => a + b, 0);

  return (
    <div className="biscuit-of-month">
      <div className="month-header">
        <button 
          className="month-nav prev"
          onClick={() => handleMonthChange('prev')}
        >
          ←
        </button>
        
        <div className="month-title">
          <h2>🏆 {months[currentMonth]} Biscuit Contest</h2>
          <p className="month-subtitle">Vote for your favorite new biscuit flavor!</p>
        </div>
        
        <button 
          className="month-nav next"
          onClick={() => handleMonthChange('next')}
        >
          →
        </button>
      </div>

      <div className="contest-info">
        <div className="info-card">
          <div className="info-icon">🎯</div>
          <h4>How It Works</h4>
          <p>Vote for your favorite new biscuit flavor. The winning recipe becomes our featured biscuit of the month!</p>
        </div>
        <div className="info-card">
          <div className="info-icon">🎁</div>
          <h4>Winner Benefits</h4>
          <p>Winning creator gets $500 prize and their biscuit featured for the entire month.</p>
        </div>
        <div className="info-card">
          <div className="info-icon">🏆</div>
          <h4>Total Votes</h4>
          <p className="vote-count">{totalVotes.toLocaleString()} votes</p>
        </div>
      </div>

      {previousWinner && (
        <div className="previous-winner">
          <div className="winner-badge">Last Month's Winner</div>
          <div className="winner-card">
            <div className="winner-info">
              <h3>{previousWinner.biscuit.name}</h3>
              <p className="winner-creator">By {previousWinner.biscuit.creator}</p>
              <p className="winner-description">{previousWinner.biscuit.description}</p>
              <div className="winner-stats">
                <div className="stat">
                  <span className="stat-label">Month:</span>
                  <span className="stat-value">{previousWinner.month}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Total Votes:</span>
                  <span className="stat-value">{previousWinner.votes.toLocaleString()}</span>
                </div>
              </div>
              <button 
                className="buy-winner-btn"
                onClick={() => addToCart(previousWinner.biscuit)}
              >
                Buy {previousWinner.month}'s Winner
              </button>
            </div>
            <div className="winner-image">
              <img src={previousWinner.biscuit.image} alt={previousWinner.biscuit.name} />
            </div>
          </div>
        </div>
      )}

      <div className="current-contest">
        <h3>Current Month's Candidates</h3>
        <p className="contest-description">
          Vote for your favorite! Poll closes at the end of {months[currentMonth]}.
        </p>

        <div className="candidates-grid">
          {biscuitCandidates.map(biscuit => {
            const votePercentage = totalVotes > 0 
              ? ((votes[biscuit.id] / totalVotes) * 100).toFixed(1)
              : 0;
            const isLeading = leadingBiscuit && parseInt(leadingBiscuit[0]) === biscuit.id;
            
            return (
              <div 
                key={biscuit.id} 
                className={`candidate-card ${isLeading ? 'leading' : ''}`}
                style={{ borderColor: biscuit.color }}
              >
                {isLeading && (
                  <div className="leading-badge" style={{ backgroundColor: biscuit.color }}>
                    🥇 Currently Leading
                  </div>
                )}
                
                <div className="candidate-image">
                  <img src={biscuit.image} alt={biscuit.name} />
                </div>
                
                <div className="candidate-info">
                  <h4>{biscuit.name}</h4>
                  <p className="candidate-creator">By {biscuit.creator}</p>
                  <p className="candidate-description">{biscuit.description}</p>
                  
                  <div className="candidate-story">
                    <span className="story-icon">📖</span>
                    <span className="story-text">{biscuit.story}</span>
                  </div>
                  
                  <div className="vote-progress">
                    <div className="progress-header">
                      <span className="vote-count">{(votes[biscuit.id] || 0).toLocaleString()} votes</span>
                      <span className="vote-percentage">{votePercentage}%</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ 
                          width: `${votePercentage}%`,
                          backgroundColor: biscuit.color
                        }}
                      />
                    </div>
                  </div>
                  
                  <div className="candidate-actions">
                    <button 
                      className={`vote-btn ${userVoted ? 'voted' : ''}`}
                      onClick={() => handleVote(biscuit.id)}
                      disabled={userVoted}
                    >
                      {userVoted ? '✓ Voted' : 'Vote for This Biscuit'}
                    </button>
                    <button 
                      className="try-btn"
                      onClick={() => addToCart(biscuit)}
                    >
                      Try It Now (${biscuit.price})
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="contest-rules">
        <h4>📜 Contest Rules</h4>
        <ul className="rules-list">
          <li>One vote per person per month</li>
          <li>Voting closes on the last day of the month</li>
          <li>Winner announced on the 1st of next month</li>
          <li>All voters get 10% off the winning biscuit</li>
          <li>Winning biscuit stays available for 3 months</li>
        </ul>
      </div>

      <div className="contest-timeline">
        <h4>⏰ Contest Timeline</h4>
        <div className="timeline">
          <div className="timeline-step active">
            <div className="step-number">1</div>
            <div className="step-content">
              <h5>Submission Period</h5>
              <p>1st - 10th of month</p>
            </div>
          </div>
          <div className="timeline-step active">
            <div className="step-number">2</div>
            <div className="step-content">
              <h5>Voting Period</h5>
              <p>11th - 30th of month</p>
            </div>
          </div>
          <div className="timeline-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h5>Winner Announcement</h5>
              <p>1st of next month</p>
            </div>
          </div>
          <div className="timeline-step">
            <div className="step-number">4</div>
            <div className="step-content">
              <h5>Featured Month</h5>
              <p>Available all month</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BiscuitOfTheMonth;