// components/Payment.js
import React, { useState } from 'react';

const Payment = ({ orderTotal, customerInfo, onCompleteOrder, onBack }) => {
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  });
  const [saveCard, setSaveCard] = useState(false);
  const [errors, setErrors] = useState({});

  const validateCardDetails = () => {
    const newErrors = {};
    
    if (!cardDetails.cardNumber.trim()) {
      newErrors.cardNumber = 'Card number is required';
    } else if (!/^\d{16}$/.test(cardDetails.cardNumber.replace(/\s/g, ''))) {
      newErrors.cardNumber = 'Card number must be 16 digits';
    }
    
    if (!cardDetails.expiryDate.trim()) {
      newErrors.expiryDate = 'Expiry date is required';
    } else if (!/^\d{2}\/\d{2}$/.test(cardDetails.expiryDate)) {
      newErrors.expiryDate = 'Format: MM/YY';
    }
    
    if (!cardDetails.cvv.trim()) {
      newErrors.cvv = 'CVV is required';
    } else if (!/^\d{3,4}$/.test(cardDetails.cvv)) {
      newErrors.cvv = 'CVV must be 3 or 4 digits';
    }
    
    if (!cardDetails.nameOnCard.trim()) {
      newErrors.nameOnCard = 'Name on card is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCardChange = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;
    
    // Format card number with spaces
    if (name === 'cardNumber') {
      formattedValue = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim();
    }
    
    // Format expiry date
    if (name === 'expiryDate' && value.length === 2 && !value.includes('/')) {
      formattedValue = value + '/';
    }
    
    setCardDetails(prev => ({
      ...prev,
      [name]: formattedValue
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (paymentMethod === 'creditCard' && !validateCardDetails()) {
      return;
    }
    
    const orderData = {
      customerInfo,
      paymentMethod,
      paymentDetails: paymentMethod === 'creditCard' ? cardDetails : null,
      total: orderTotal,
      orderDate: new Date().toISOString()
    };
    
    onCompleteOrder(orderData);
  };

  return (
    <div className="payment">
      <div className="checkout-header">
        <h2>Payment</h2>
        <div className="checkout-steps">
          <span className="step completed">1. Customer Details</span>
          <span className="step active">2. Payment</span>
          <span className="step">3. Confirmation</span>
        </div>
      </div>

      <div className="checkout-content">
        <form onSubmit={handleSubmit} className="payment-form">
          <div className="form-section">
            <h3>Select Payment Method</h3>
            <div className="payment-methods">
              <label className="payment-method">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="creditCard"
                  checked={paymentMethod === 'creditCard'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-method-content">
                  <span className="payment-icon">💳</span>
                  <div>
                    <h4>Credit/Debit Card</h4>
                    <p>Visa, Mastercard, American Express</p>
                  </div>
                </div>
              </label>

              <label className="payment-method">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="paypal"
                  checked={paymentMethod === 'paypal'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-method-content">
                  <span className="payment-icon">📱</span>
                  <div>
                    <h4>PayPal</h4>
                    <p>Pay securely with your PayPal account</p>
                  </div>
                </div>
              </label>

              <label className="payment-method">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="applePay"
                  checked={paymentMethod === 'applePay'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-method-content">
                  <span className="payment-icon">🍎</span>
                  <div>
                    <h4>Apple Pay</h4>
                    <p>Pay with Apple Pay</p>
                  </div>
                </div>
              </label>

              <label className="payment-method">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cashOnDelivery"
                  checked={paymentMethod === 'cashOnDelivery'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-method-content">
                  <span className="payment-icon">💰</span>
                  <div>
                    <h4>Cash on Delivery</h4>
                    <p>Pay when you receive your order</p>
                  </div>
                </div>
              </label>
            </div>
          </div>

          {paymentMethod === 'creditCard' && (
            <div className="form-section">
              <h3>Card Details</h3>
              <div className="form-group">
                <label htmlFor="nameOnCard">Name on Card *</label>
                <input
                  type="text"
                  id="nameOnCard"
                  name="nameOnCard"
                  value={cardDetails.nameOnCard}
                  onChange={handleCardChange}
                  placeholder="John Doe"
                  className={errors.nameOnCard ? 'error' : ''}
                />
                {errors.nameOnCard && <span className="error-message">{errors.nameOnCard}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="cardNumber">Card Number *</label>
                <input
                  type="text"
                  id="cardNumber"
                  name="cardNumber"
                  value={cardDetails.cardNumber}
                  onChange={handleCardChange}
                  placeholder="1234 5678 9012 3456"
                  maxLength="19"
                  className={errors.cardNumber ? 'error' : ''}
                />
                {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="expiryDate">Expiry Date *</label>
                  <input
                    type="text"
                    id="expiryDate"
                    name="expiryDate"
                    value={cardDetails.expiryDate}
                    onChange={handleCardChange}
                    placeholder="MM/YY"
                    maxLength="5"
                    className={errors.expiryDate ? 'error' : ''}
                  />
                  {errors.expiryDate && <span className="error-message">{errors.expiryDate}</span>}
                </div>

                <div className="form-group">
                  <label htmlFor="cvv">CVV *</label>
                  <input
                    type="text"
                    id="cvv"
                    name="cvv"
                    value={cardDetails.cvv}
                    onChange={handleCardChange}
                    placeholder="123"
                    maxLength="4"
                    className={errors.cvv ? 'error' : ''}
                  />
                  {errors.cvv && <span className="error-message">{errors.cvv}</span>}
                </div>
              </div>

              <div className="form-group checkbox">
                <input
                  type="checkbox"
                  id="saveCard"
                  checked={saveCard}
                  onChange={(e) => setSaveCard(e.target.checked)}
                />
                <label htmlFor="saveCard">Save card for future purchases</label>
              </div>
            </div>
          )}

          {paymentMethod === 'paypal' && (
            <div className="alternative-payment">
              <div className="payment-info">
                <p>You will be redirected to PayPal to complete your payment securely.</p>
                <button type="button" className="paypal-btn">
                  Continue with PayPal
                </button>
              </div>
            </div>
          )}

          {paymentMethod === 'applePay' && (
            <div className="alternative-payment">
              <div className="payment-info">
                <p>You will be redirected to Apple Pay to complete your payment securely.</p>
                <button type="button" className="apple-pay-btn">
                  Continue with Apple Pay
                </button>
              </div>
            </div>
          )}

          <div className="form-actions">
            <button type="button" className="back-btn" onClick={onBack}>
              ← Back to Details
            </button>
            <button type="submit" className="complete-order-btn">
              Complete Order
            </button>
          </div>
        </form>

        <div className="order-summary-payment">
          <h3>Order Summary</h3>
          <div className="summary-totals">
            <div className="summary-row">
              <span>Items Total</span>
              <span>${(orderTotal - 5.99 - (orderTotal * 0.08)).toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>$5.99</span>
            </div>
            <div className="summary-row">
              <span>Tax</span>
              <span>${(orderTotal * 0.08).toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${orderTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="security-info">
            <div className="security-item">
              <span className="security-icon">🔒</span>
              <span>Secure SSL Encryption</span>
            </div>
            <div className="security-item">
              <span className="security-icon">✓</span>
              <span>Your payment information is secure</span>
            </div>
            <div className="security-item">
              <span className="security-icon">🛡️</span>
              <span>PCI DSS Compliant</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;
