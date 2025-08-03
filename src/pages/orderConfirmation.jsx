// src/OrderConfirmation.js
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function OrderConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { grandTotal } = location.state || {};

  const handleStartNewOrder = () => {
    navigate('/');
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>✅ Order Confirmed!</h1>
      <p>Thank you for your order. 🎉</p>
      <h2>Total Paid: ${grandTotal?.toFixed(2)}</h2>

      <button onClick={handleStartNewOrder} style={{ marginTop: '1rem' }}>
        Start New Order
      </button>
    </div>
  );
}

export default OrderConfirmation;
