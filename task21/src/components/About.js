// components/About.js
import React from 'react';
import WeeklySpecial from './WeeklySpecial';
import "./About.css";

const About = ({ addToCart }) => {
  return (
    <div className="about-section" id="about">
      <div className="about-header">
        <h1>About Biscuit Delights</h1>
        <p className="subtitle">Our Story of Passion, Quality, and Delicious Biscuits</p>
      </div>
      
      <div className="about-content">
        <div className="about-image">
          <img 
            src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
            alt="Our bakery"
          />
        </div>
        
        <div className="about-info">
          <h2>Our Heritage</h2>
          <p className="about-description">
            For over 20 years, we've been crafting the finest artisanal biscuits using traditional recipes 
            passed down through generations. What started as a small family bakery in Sweet City has grown 
            into a beloved destination for biscuit lovers everywhere.
          </p>
          
          <div className="about-stats">
            <div className="stat">
              <div className="stat-number">20+</div>
              <div className="stat-label">Years of Excellence</div>
            </div>
            <div className="stat">
              <div className="stat-number">50+</div>
              <div className="stat-label">Biscuit Varieties</div>
            </div>
            <div className="stat">
              <div className="stat-number">100K+</div>
              <div className="stat-label">Happy Customers</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="about-values">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <div className="value-icon">🌾</div>
            <h3>Premium Ingredients</h3>
            <p>We source only the finest local and organic ingredients for our biscuits.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">👨‍🍳</div>
            <h3>Artisanal Craftsmanship</h3>
            <p>Every biscuit is handcrafted with care by our master bakers.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">❤️</div>
            <h3>Family Recipes</h3>
            <p>Traditional recipes perfected over generations of baking.</p>
          </div>
          <div className="value-card">
            <div className="value-icon">🌱</div>
            <h3>Sustainability</h3>
            <p>Eco-friendly packaging and ethical sourcing practices.</p>
          </div>
        </div>
      </div>
      
      <div className="about-team">
        <h2>Meet Our Master Bakers</h2>
        <div className="team-grid">
          <div className="team-member">
            <div className="member-image">
              <div className="avatar-placeholder">👨‍🍳</div>
            </div>
            <h3>Chef Marco</h3>
            <p className="member-role">Head Baker</p>
            <p>25 years of baking experience</p>
          </div>
          <div className="team-member">
            <div className="member-image">
              <div className="avatar-placeholder">👩‍🍳</div>
            </div>
            <h3>Sarah Chen</h3>
            <p className="member-role">Pastry Chef</p>
            <p>Specializes in gluten-free recipes</p>
          </div>
          <div className="team-member">
            <div className="member-image">
              <div className="avatar-placeholder">👨‍🍳</div>
            </div>
            <h3>James Wilson</h3>
            <p className="member-role">Recipe Developer</p>
            <p>Creates our seasonal collections</p>
          </div>
        </div>
      </div>
      
      <div className="about-location">
        <h2>Visit Our Bakery</h2>
        <div className="location-content">
          <div className="location-info">
            <h3>📍 Sweet City Location</h3>
            <p>123 Baker Street, Sweet City, SC 12345</p>
            <p><strong>Hours:</strong> Mon-Sat: 7AM-7PM, Sun: 8AM-5PM</p>
            <p><strong>Phone:</strong> (555) 123-4567</p>
            <p><strong>Email:</strong> visit@biscuitdelights.com</p>
            <button className="directions-btn">Get Directions</button>
          </div>
          <div className="location-image">
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
              alt="Our bakery storefront"
            />
          </div>
        </div>
      </div>
      
      <div className="about-commitment">
        <h2>Our Commitment to Quality</h2>
        <div className="commitment-content">
          <p>
            At Biscuit Delights, we believe that great biscuits start with great ingredients and end with
            happy customers. That's why we:
          </p>
          <ul className="commitment-list">
            <li>✔️ Bake fresh daily to ensure maximum flavor and crunch</li>
            <li>✔️ Use real butter, never margarine or shortening</li>
            <li>✔️ Offer vegan and gluten-free options for all dietary needs</li>
            <li>✔️ Support local farmers and sustainable agriculture</li>
            <li>✔️ Continuously innovate with new flavors while honoring tradition</li>
          </ul>
        </div>
      </div>

      <WeeklySpecial addToCart={addToCart} />
    </div>
  );
};

export default About;