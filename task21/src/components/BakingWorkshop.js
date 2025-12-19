// components/BakingWorkshop.js
import React, { useState } from 'react';

const BakingWorkshop = () => {
  const [selectedWorkshop, setSelectedWorkshop] = useState(0);
  const [registered, setRegistered] = useState(false);

  const workshops = [
    {
      id: 1,
      title: "Biscuit Decorating Masterclass",
      date: "March 15, 2024",
      time: "2:00 PM - 4:00 PM",
      instructor: "Chef Maria Rodriguez",
      level: "Beginner",
      price: 49.99,
      seats: 12,
      description: "Learn the art of biscuit decoration with royal icing and edible paints",
      topics: ["Royal icing techniques", "Color mixing", "Piping basics", "Edible decorations"],
      image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 2,
      title: "Advanced Pastry Techniques",
      date: "March 22, 2024",
      time: "10:00 AM - 1:00 PM",
      instructor: "Pastry Chef James Wilson",
      level: "Advanced",
      price: 79.99,
      seats: 8,
      description: "Master complex pastry techniques for professional results",
      topics: ["Laminated doughs", "Chocolate tempering", "Sugar work", "Plating techniques"],
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 3,
      title: "Kids Baking Adventure",
      date: "March 29, 2024",
      time: "11:00 AM - 12:30 PM",
      instructor: "Baking Educator Sarah Chen",
      level: "Kids (5-12)",
      price: 34.99,
      seats: 15,
      description: "Fun and safe baking experience for young aspiring bakers",
      topics: ["Cookie cutting", "Simple decoration", "Kitchen safety", "Measuring basics"],
      image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
      id: 4,
      title: "Gluten-Free Baking",
      date: "April 5, 2024",
      time: "3:00 PM - 5:00 PM",
      instructor: "Nutritionist Chef David Park",
      level: "Intermediate",
      price: 59.99,
      seats: 10,
      description: "Learn to create delicious gluten-free biscuits and pastries",
      topics: ["Gluten-free flours", "Binding agents", "Texture control", "Recipe adaptation"],
      image: "https://images.unsplash.com/photo-1590080874088-8b7b8b8b8b8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
  ];

  const handleRegister = () => {
    if (registered) {
      setRegistered(false);
      alert("Registration cancelled successfully.");
    } else {
      setRegistered(true);
      alert(`✅ Successfully registered for "${workshops[selectedWorkshop].title}"! Check your email for details.`);
    }
  };

  return (
    <div className="baking-workshop">
      <div className="workshop-header">
        <h2>👨‍🍳 Baking Workshops</h2>
        <p className="subtitle">Learn from master bakers and enhance your skills</p>
      </div>

      <div className="workshop-selector">
        {workshops.map((workshop, index) => (
          <button
            key={workshop.id}
            className={`workshop-tab ${selectedWorkshop === index ? 'active' : ''}`}
            onClick={() => {
              setSelectedWorkshop(index);
              setRegistered(false);
            }}
          >
            {workshop.title}
          </button>
        ))}
      </div>

      <div className="workshop-content">
        <div className="workshop-details">
          <div className="workshop-image">
            <img src={workshops[selectedWorkshop].image} alt={workshops[selectedWorkshop].title} />
          </div>
          
          <div className="workshop-info">
            <div className="workshop-header-info">
              <h3>{workshops[selectedWorkshop].title}</h3>
              <div className="workshop-meta">
                <span className="meta-badge level">{workshops[selectedWorkshop].level}</span>
                <span className="meta-badge seats">
                  {workshops[selectedWorkshop].seats} seats left
                </span>
                <span className="meta-badge price">
                  ${workshops[selectedWorkshop].price.toFixed(2)}
                </span>
              </div>
            </div>

            <p className="workshop-description">{workshops[selectedWorkshop].description}</p>

            <div className="workshop-schedule">
              <h4>📅 Schedule Details</h4>
              <div className="schedule-grid">
                <div className="schedule-item">
                  <span className="schedule-label">Date:</span>
                  <span className="schedule-value">{workshops[selectedWorkshop].date}</span>
                </div>
                <div className="schedule-item">
                  <span className="schedule-label">Time:</span>
                  <span className="schedule-value">{workshops[selectedWorkshop].time}</span>
                </div>
                <div className="schedule-item">
                  <span className="schedule-label">Duration:</span>
                  <span className="schedule-value">
                    {workshops[selectedWorkshop].id === 2 ? '3 hours' : 
                     workshops[selectedWorkshop].id === 3 ? '1.5 hours' : '2 hours'}
                  </span>
                </div>
                <div className="schedule-item">
                  <span className="schedule-label">Instructor:</span>
                  <span className="schedule-value instructor">
                    {workshops[selectedWorkshop].instructor}
                  </span>
                </div>
              </div>
            </div>

            <div className="workshop-topics">
              <h4>🎯 What You'll Learn</h4>
              <div className="topics-grid">
                {workshops[selectedWorkshop].topics.map((topic, index) => (
                  <div key={index} className="topic-item">
                    <span className="topic-check">✓</span>
                    {topic}
                  </div>
                ))}
              </div>
            </div>

            <div className="workshop-includes">
              <h4>📦 Workshop Includes</h4>
              <ul>
                <li>All ingredients and equipment</li>
                <li>Recipe booklet</li>
                <li>Take-home box of your creations</li>
                <li>Certificate of completion</li>
                <li>10% discount on store purchases</li>
              </ul>
            </div>

            <div className="workshop-actions">
              <button
                className={`register-btn ${registered ? 'registered' : ''}`}
                onClick={handleRegister}
              >
                {registered ? '✓ Registered' : 'Register Now'}
              </button>
              <button className="gift-btn">
                🎁 Gift This Workshop
              </button>
            </div>
          </div>
        </div>

        <div className="workshop-sidebar">
          <div className="sidebar-card">
            <h4>📍 Location</h4>
            <p className="location">Biscuit Delights Kitchen Studio</p>
            <p className="address">123 Baker Street, Sweet City</p>
            <p className="note">Easy parking available</p>
          </div>

          <div className="sidebar-card">
            <h4>⏰ Upcoming Workshops</h4>
            <div className="upcoming-list">
              {workshops.map((workshop, index) => (
                index !== selectedWorkshop && (
                  <div key={workshop.id} className="upcoming-item">
                    <div className="upcoming-date">{workshop.date}</div>
                    <div className="upcoming-title">{workshop.title}</div>
                    <button
                      className="view-upcoming-btn"
                      onClick={() => setSelectedWorkshop(index)}
                    >
                      View
                    </button>
                  </div>
                )
              ))}
            </div>
          </div>

          <div className="sidebar-card">
            <h4>ℹ️ Important Notes</h4>
            <ul className="notes-list">
              <li>Arrive 15 minutes early</li>
              <li>Wear comfortable clothing</li>
              <li>Allergies must be notified in advance</li>
              <li>Cancellation up to 48 hours before</li>
              <li>Photos allowed for personal use</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BakingWorkshop;