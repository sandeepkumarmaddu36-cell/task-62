// components/OrderConfirmation.js
import React, { useState, useEffect } from 'react';

const OrderConfirmation = ({ orderData, cart, onContinueShopping }) => {
  const [orderNumber] = useState(`ORD-${Math.floor(Math.random() * 1000000)}${Date.now().toString().slice(-6)}`);
  const [orderDate] = useState(new Date());
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState('');
  
  useEffect(() => {
    // Calculate expected delivery date (3-5 business days from now)
    const deliveryDate = new Date(orderDate);
    deliveryDate.setDate(deliveryDate.getDate() + 3 + Math.floor(Math.random() * 3));
    setExpectedDeliveryDate(deliveryDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }));
  }, [orderDate]);

  const formatOrderDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const orderTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = 5.99;
  const tax = orderTotal * 0.08;
  const total = orderTotal + shipping + tax;

  return (
    <div className="order-confirmation">
      <div className="confirmation-header">
        <div className="confirmation-icon">✅</div>
        <h2>Order Confirmed!</h2>
        <p className="confirmation-subtitle">Thank you for your order</p>
        <div className="order-number">Order #{orderNumber}</div>
      </div>

      <div className="confirmation-content">
        <div className="confirmation-details">
          <div className="detail-card">
            <h3>📅 Order Information</h3>
            <div className="detail-row">
              <span>Order Date:</span>
              <span>{formatOrderDate(orderDate)}</span>
            </div>
            <div className="detail-row">
              <span>Order Status:</span>
              <span className="status processing">Processing</span>
            </div>
            <div className="detail-row">
              <span>Payment Method:</span>
              <span>{orderData.paymentMethod === 'creditCard' ? 'Credit Card' : 
                    orderData.paymentMethod === 'paypal' ? 'PayPal' : 'Apple Pay'}</span>
            </div>
            <div className="detail-row">
              <span>Payment Status:</span>
              <span className="status paid">Paid</span>
            </div>
          </div>

          <div className="detail-card">
            <h3>🚚 Delivery Information</h3>
            <div className="detail-row">
              <span>Shipping Address:</span>
              <span>
                {orderData.customerInfo.address}<br />
                {orderData.customerInfo.city}, {orderData.customerInfo.zipCode}<br />
                {orderData.customerInfo.country}
              </span>
            </div>
            <div className="detail-row">
              <span>Expected Delivery:</span>
              <span className="delivery-date">{expectedDeliveryDate}</span>
            </div>
            <div className="detail-row">
              <span>Contact:</span>
              <span>
                {orderData.customerInfo.fullName}<br />
                {orderData.customerInfo.email}<br />
                {orderData.customerInfo.phone}
              </span>
            </div>
          </div>

          <div className="detail-card">
            <h3>📋 Order Summary</h3>
            <div className="order-items">
              {cart.map(item => (
                <div key={item.id} className="order-item">
                  <div className="order-item-info">
                    <span className="order-item-name">{item.name}</span>
                    <span className="order-item-quantity">x{item.quantity}</span>
                  </div>
                  <span className="order-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>${orderTotal.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Shipping:</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Tax:</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="total-row grand-total">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="next-steps">
          <h3>What's Next?</h3>
          <div className="steps-timeline">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Order Confirmation</h4>
                <p>You will receive an email confirmation shortly.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Order Processing</h4>
                <p>We're preparing your biscuits for shipment.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Shipping</h4>
                <p>Your order will ship within 24 hours.</p>
              </div>
            </div>
            <div className="step-item">
              <div className="step-number">4</div>
              <div className="step-content">
                <h4>Delivery</h4>
                <p>Expected delivery: {expectedDeliveryDate}</p>
              </div>
            </div>
          </div>

          <div className="confirmation-actions">
            <button className="print-btn" onClick={() => window.print()}>
              🖨️ Print Order Details
            </button>
            <button className="email-btn">
              📧 Email Receipt
            </button>
            <button className="track-btn">
              📦 Track Order
            </button>
            <button className="continue-btn" onClick={onContinueShopping}>
              Continue Shopping →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;