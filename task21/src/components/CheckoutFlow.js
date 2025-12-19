// components/CheckoutFlow.js
import React, { useState } from 'react';
import CustomerDetails from './CustomerDetails';
import Payment from './Payment';
import OrderConfirmation from './OrderConfirmation';
import OrderList from './OrderList';

const CheckoutFlow = ({ cart, onClearCart, onContinueShopping }) => {
  const [step, setStep] = useState('customerDetails');
  const [customerInfo, setCustomerInfo] = useState(null);
  const [orderData, setOrderData] = useState(null);
  const [showOrderList, setShowOrderList] = useState(false);

  const handleProceedToPayment = (info) => {
    setCustomerInfo(info);
    setStep('payment');
  };

  const handleCompleteOrder = (order) => {
    setOrderData(order);
    setStep('confirmation');
    // In a real app, you would save the order to a database here
    localStorage.setItem('lastOrder', JSON.stringify(order));
  };

  const handleBackToCart = () => {
    setStep('customerDetails');
  };

  const handleBackToDetails = () => {
    setStep('customerDetails');
  };

  const handleContinueShopping = () => {
    onContinueShopping();
    setStep('customerDetails');
    setCustomerInfo(null);
    setOrderData(null);
  };

  const calculateOrderTotal = () => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 5.99;
    const tax = subtotal * 0.08;
    return subtotal + shipping + tax;
  };

  if (showOrderList) {
    return (
      <div className="checkout-flow">
        <button className="back-to-checkout" onClick={() => setShowOrderList(false)}>
          ← Back to Checkout
        </button>
        <OrderList />
      </div>
    );
  }

  return (
    <div className="checkout-flow">
      <div className="checkout-header-main">
        <h1>Checkout</h1>
        <button className="view-orders-btn" onClick={() => setShowOrderList(true)}>
          📋 View My Orders
        </button>
      </div>

      {step === 'customerDetails' && (
        <CustomerDetails
          cart={cart}
          onProceedToPayment={handleProceedToPayment}
          onBack={onContinueShopping}
        />
      )}

      {step === 'payment' && customerInfo && (
        <Payment
          orderTotal={calculateOrderTotal()}
          customerInfo={customerInfo}
          onCompleteOrder={handleCompleteOrder}
          onBack={handleBackToDetails}
        />
      )}

      {step === 'confirmation' && orderData && (
        <OrderConfirmation
          orderData={orderData}
          cart={cart}
          onContinueShopping={handleContinueShopping}
        />
      )}
    </div>
  );
};

export default CheckoutFlow;