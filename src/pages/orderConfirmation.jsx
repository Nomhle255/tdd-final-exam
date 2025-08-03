// OrderConfirmation.js
import React from 'react';

function OrderConfirmation({ setOrderPhase }) {
  const randomOrderNumber = Math.floor(Math.random() * 1000000);

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Thank You!</h1>
      <p>Your order number is <strong>{randomOrderNumber}</strong></p>
      <p>We will prepare your delicious ice cream soon 😋</p>

      <button onClick={() => setOrderPhase('entry')} style={{ marginTop: '1rem' }}>
        Start New Order
      </button>
    </div>
  );
}

export default OrderConfirmation;