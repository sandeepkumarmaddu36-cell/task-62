// components/CommunityReviews.js
import React, { useState } from 'react';

const CommunityReviews = () => {
  const [selectedProduct, setSelectedProduct] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const products = [
    { id: 'all', name: 'All Products' },
    { id: 'chocolate', name: 'Chocolate Chip Delight' },
    { id: 'butter', name: 'Classic Butter Cookie' },
    { id: 'gluten-free', name: 'Gluten-Free Almond' },
    { id: 'seasonal', name: 'Seasonal Specials' }
  ];

  const reviews = [
    {
      id: 1,
      user: 'Emily R.',
      rating: 5,
      date: '2024-01-15',
      product: 'Chocolate Chip Delight',
      title: 'Best chocolate biscuits ever!',
      content: 'These are absolutely divine. The chocolate chunks are generous and the cookie itself is perfectly chewy. My family can\'t get enough of them!',
      verified: true,
      helpful: 24,
      images: ['https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=60']
    },
    {
      id: 2,
      user: 'Michael T.',
      rating: 4,
      date: '2024-01-14',
      product: 'Gluten-Free Almond',
      title: 'Finally, gluten-free that tastes great!',
      content: 'As someone with celiac disease, I\'m always skeptical of gluten-free products. These exceeded my expectations. Crunchy, flavorful, and no aftertaste.',
      verified: true,
      helpful: 18,
      images: []
    },
    {
      id: 3,
      user: 'Sarah K.',
      rating: 5,
      date: '2024-01-12',
      product: 'Classic Butter Cookie',
      title: 'Just like grandma used to make',
      content: 'The perfect balance of buttery flavor and crisp texture. These bring back childhood memories. Highly recommend for tea time!',
      verified: false,
      helpful: 32,
      images: ['https://images.unsplash.com/photo-1558961363-fa8fdf82db35?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=60']
    },
    {
      id: 4,
      user: 'David L.',
      rating: 5,
      date: '2024-01-10',
      product: 'Seasonal Specials',
      title: 'Winter collection is magical',
      content: 'The peppermint cocoa biscuits are incredible! Perfect holiday treat. Packaging was beautiful and made a great gift.',
      verified: true,
      helpful: 15,
      images: []
    },
    {
      id: 5,
      user: 'Chef Marco',
      rating: 5,
      date: '2024-01-08',
      product: 'All Products',
      title: 'Professional baker approves!',
      content: 'As a professional pastry chef, I\'m impressed with the quality. The ingredients are premium and the execution is perfect. Will be ordering for my cafe.',
      verified: true,
      helpful: 42,
      images: []
    }
  ];

  const filteredReviews = selectedProduct === 'all' 
    ? reviews 
    : reviews.filter(review => review.product.toLowerCase().includes(selectedProduct));

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.date) - new Date(a.date);
    } else if (sortBy === 'helpful') {
      return b.helpful - a.helpful;
    } else if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return 0;
  });

  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
  const totalReviews = reviews.length;

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span key={i} className={i < rating ? 'star filled' : 'star'}>
        ★
      </span>
    ));
  };

  return (
    <div className="community-reviews">
      <div className="reviews-header">
        <h2>⭐ Community Reviews</h2>
        <p className="subtitle">See what our customers are saying</p>
      </div>

      <div className="reviews-stats">
        <div className="overall-rating">
          <div className="rating-number">{averageRating.toFixed(1)}</div>
          <div className="rating-stars">{renderStars(Math.round(averageRating))}</div>
          <div className="rating-count">Based on {totalReviews} reviews</div>
        </div>

        <div className="rating-distribution">
          <h4>Rating Breakdown</h4>
          {[5, 4, 3, 2, 1].map(stars => {
            const count = reviews.filter(r => r.rating === stars).length;
            const percentage = (count / totalReviews) * 100;
            return (
              <div key={stars} className="distribution-row">
                <span className="stars-label">{stars} stars</span>
                <div className="distribution-bar">
                  <div 
                    className="distribution-fill"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="distribution-count">{count}</span>
              </div>
            );
          })}
        </div>

        <div className="review-filters">
          <div className="filter-group">
            <label>Filter by Product:</label>
            <select 
              value={selectedProduct} 
              onChange={(e) => setSelectedProduct(e.target.value)}
            >
              {products.map(product => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label>Sort by:</label>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="recent">Most Recent</option>
              <option value="helpful">Most Helpful</option>
              <option value="rating">Highest Rating</option>
            </select>
          </div>
        </div>
      </div>

      <div className="reviews-grid">
        {sortedReviews.map(review => (
          <div key={review.id} className="review-card">
            <div className="review-header">
              <div className="user-info">
                <div className="user-avatar">
                  {review.user.charAt(0)}
                </div>
                <div className="user-details">
                  <div className="user-name">{review.user}</div>
                  <div className="review-date">
                    {new Date(review.date).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </div>
                </div>
              </div>
              <div className="review-meta">
                {review.verified && (
                  <span className="verified-badge">✓ Verified Purchase</span>
                )}
                <div className="review-rating">
                  {renderStars(review.rating)}
                </div>
              </div>
            </div>

            <div className="review-body">
              <h4 className="review-title">{review.title}</h4>
              <p className="review-content">{review.content}</p>
              <div className="review-product">
                <span className="product-label">Product:</span>
                <span className="product-name">{review.product}</span>
              </div>
            </div>

            {review.images.length > 0 && (
              <div className="review-images">
                {review.images.map((image, index) => (
                  <div key={index} className="review-image">
                    <img src={image} alt="Review" />
                  </div>
                ))}
              </div>
            )}

            <div className="review-footer">
              <div className="helpful-count">
                {review.helpful} people found this helpful
              </div>
              <div className="review-actions">
                <button className="helpful-btn">
                  👍 Helpful
                </button>
                <button className="reply-btn">
                  💬 Reply
                </button>
                <button className="share-btn">
                  🔗 Share
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="write-review">
        <h3>Share Your Experience</h3>
        <div className="review-form">
          <div className="form-group">
            <label>Select Product:</label>
            <select>
              <option>Choose a product</option>
              {products.slice(1).map(product => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Your Rating:</label>
            <div className="rating-input">
              {[1, 2, 3, 4, 5].map(star => (
                <button key={star} className="star-input">
                  ★
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Review Title:</label>
            <input type="text" placeholder="Summarize your experience" />
          </div>

          <div className="form-group">
            <label>Your Review:</label>
            <textarea 
              placeholder="Tell others about your experience with this product..."
              rows="4"
            />
          </div>

          <div className="form-group">
            <label>Upload Photos (Optional):</label>
            <div className="upload-area">
              <div className="upload-placeholder">
                <span className="upload-icon">📷</span>
                <p>Drag & drop photos or click to upload</p>
                <p className="upload-note">Up to 3 photos, 5MB each</p>
              </div>
            </div>
          </div>

          <button className="submit-review-btn">
            Submit Review
          </button>
        </div>
      </div>

      <div className="review-guidelines">
        <h4>Review Guidelines</h4>
        <ul>
          <li>Share your honest experience with the product</li>
          <li>Focus on the product quality and your experience</li>
          <li>Avoid personal information and promotional content</li>
          <li>Verified purchases get a special badge</li>
          <li>Photos help other customers make decisions</li>
        </ul>
      </div>
    </div>
  );
};

export default CommunityReviews;