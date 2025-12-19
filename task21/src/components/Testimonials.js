// components/Testimonials.js
import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      comment: "The chocolate chip biscuits are absolutely divine! My family can't get enough.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 2,
      name: "Michael Chen",
      comment: "As someone with gluten intolerance, their gluten-free options are a lifesaver!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 3,
      name: "Emma Wilson",
      comment: "Fresh, crispy, and full of flavor. The butter cookies remind me of my childhood!",
      rating: 4,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
    },
    {
      id: 4,
      name: "David Rodriguez",
      comment: "Perfect for tea time. The savory crackers are my new favorite snack!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
    }
  ];

  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>
      <div className="testimonial-grid">
        {testimonials.map(testimonial => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="testimonial-header">
              <div className="testimonial-image">
                <img src={testimonial.image} alt={testimonial.name} />
              </div>
              <div className="testimonial-info">
                <h4>{testimonial.name}</h4>
                <div className="testimonial-rating">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < testimonial.rating ? 'filled' : ''}>
                      ★
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <p className="testimonial-comment">"{testimonial.comment}"</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;