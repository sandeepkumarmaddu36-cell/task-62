// components/InteractiveTasteQuiz.js
import React, { useState } from 'react';

const InteractiveTasteQuiz = ({ addToCart }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizComplete, setQuizComplete] = useState(false);
  const [recommendedBiscuits, setRecommendedBiscuits] = useState([]);

  const questions = [
    {
      id: 1,
      question: "What's your preferred flavor profile?",
      options: [
        { id: 'sweet', text: 'Sweet & Classic', icon: '🍬' },
        { id: 'savory', text: 'Savory & Herby', icon: '🌿' },
        { id: 'chocolate', text: 'Rich Chocolate', icon: '🍫' },
        { id: 'fruity', text: 'Fruity & Tangy', icon: '🍋' }
      ]
    },
    {
      id: 2,
      question: "How do you like your biscuits?",
      options: [
        { id: 'crunchy', text: 'Super Crunchy', icon: '🥨' },
        { id: 'chewy', text: 'Soft & Chewy', icon: '🍪' },
        { id: 'crisp', text: 'Light & Crisp', icon: '🎯' },
        { id: 'buttery', text: 'Buttery & Melt-in-Mouth', icon: '🧈' }
      ]
    },
    {
      id: 3,
      question: "What's the occasion?",
      options: [
        { id: 'tea', text: 'Afternoon Tea', icon: '☕' },
        { id: 'gift', text: 'Gift Giving', icon: '🎁' },
        { id: 'snack', text: 'Everyday Snacking', icon: '🍽️' },
        { id: 'celebration', text: 'Special Celebration', icon: '🎉' }
      ]
    },
    {
      id: 4,
      question: "Any dietary preferences?",
      options: [
        { id: 'none', text: 'No Restrictions', icon: '✅' },
        { id: 'gluten-free', text: 'Gluten Free', icon: '🌾' },
        { id: 'vegan', text: 'Vegan', icon: '🌱' },
        { id: 'low-sugar', text: 'Lower Sugar', icon: '🍃' }
      ]
    }
  ];

  const biscuitDatabase = [
    {
      id: 1,
      name: "Classic Butter Cookie",
      matches: ['sweet', 'buttery', 'tea', 'none'],
      price: 3.99,
      description: "Perfect for tea time"
    },
    {
      id: 2,
      name: "Savory Cheese Cracker",
      matches: ['savory', 'crisp', 'snack', 'none'],
      price: 3.79,
      description: "Great for cheese boards"
    },
    {
      id: 3,
      name: "Double Chocolate Biscuit",
      matches: ['chocolate', 'chewy', 'celebration', 'none'],
      price: 4.99,
      description: "Chocolate lover's dream"
    },
    {
      id: 4,
      name: "Gluten-Free Almond",
      matches: ['sweet', 'crunchy', 'tea', 'gluten-free'],
      price: 5.49,
      description: "Crunchy almond delight"
    },
    {
      id: 5,
      name: "Vegan Oat & Date",
      matches: ['fruity', 'chewy', 'snack', 'vegan'],
      price: 5.29,
      description: "Healthy and delicious"
    },
    {
      id: 6,
      name: "Lemon Zest Shortbread",
      matches: ['fruity', 'buttery', 'tea', 'none'],
      price: 4.89,
      description: "Refreshing citrus flavor"
    },
    {
      id: 7,
      name: "Everything Bagel Cracker",
      matches: ['savory', 'crunchy', 'snack', 'none'],
      price: 4.19,
      description: "Savory with bagel seasoning"
    },
    {
      id: 8,
      name: "Dark Chocolate Sea Salt",
      matches: ['chocolate', 'crisp', 'gift', 'none'],
      price: 5.79,
      description: "Gourmet chocolate experience"
    }
  ];

  const handleAnswer = (answerId) => {
    const newAnswers = [...answers, answerId];
    setAnswers(newAnswers);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateRecommendations(newAnswers);
      setQuizComplete(true);
    }
  };

  const calculateRecommendations = (userAnswers) => {
    const scores = biscuitDatabase.map(biscuit => {
      let score = 0;
      userAnswers.forEach(answer => {
        if (biscuit.matches.includes(answer)) {
          score++;
        }
      });
      return { ...biscuit, score };
    });
    
    const sorted = scores.sort((a, b) => b.score - a.score);
    setRecommendedBiscuits(sorted.slice(0, 3));
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setQuizComplete(false);
    setRecommendedBiscuits([]);
  };

  if (quizComplete) {
    return (
      <div className="taste-quiz">
        <div className="quiz-header">
          <h2>🎯 Your Perfect Biscuit Match!</h2>
          <p className="subtitle">Based on your taste preferences</p>
        </div>
        
        <div className="quiz-results">
          <div className="results-summary">
            <h3>We Found Your Matches!</h3>
            <p className="results-description">
              Based on your preferences, here are our top recommendations:
            </p>
          </div>
          
          <div className="recommendations-grid">
            {recommendedBiscuits.map((biscuit, index) => (
              <div key={biscuit.id} className="recommendation-card">
                <div className="match-badge">Match Score: {biscuit.score}/4</div>
                <div className="recommendation-info">
                  <h4>{biscuit.name}</h4>
                  <p className="recommendation-desc">{biscuit.description}</p>
                  <div className="recommendation-price">${biscuit.price.toFixed(2)}</div>
                  <button 
                    className="add-match-btn"
                    onClick={() => addToCart(biscuit)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="quiz-actions">
            <button className="retake-btn" onClick={resetQuiz}>
              ↻ Retake Quiz
            </button>
            <button className="browse-all-btn">
              Browse All Biscuits →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="taste-quiz">
      <div className="quiz-header">
        <h2>🔍 Find Your Perfect Biscuit</h2>
        <p className="subtitle">Take our quick quiz to discover biscuits tailored to your taste</p>
      </div>
      
      <div className="quiz-progress">
        <div className="progress-bar">
          <div 
            className="progress-fill"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>
        <div className="progress-text">
          Question {currentQuestion + 1} of {questions.length}
        </div>
      </div>
      
      <div className="quiz-content">
        <div className="question-card">
          <h3 className="question-text">{questions[currentQuestion].question}</h3>
          
          <div className="options-grid">
            {questions[currentQuestion].options.map(option => (
              <button
                key={option.id}
                className="option-btn"
                onClick={() => handleAnswer(option.id)}
              >
                <span className="option-icon">{option.icon}</span>
                <span className="option-text">{option.text}</span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="quiz-tip">
          <div className="tip-icon">💡</div>
          <p>Your answers help us recommend biscuits you'll love!</p>
        </div>
      </div>
    </div>
  );
};

export default InteractiveTasteQuiz;