// src/OrderSummary.js
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function OrderSummary() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  const { scoops, selectedToppings, grandTotal } = state || {};

  const handleConfirm = () => {
    navigate('/confirmation', {
      state: {
        grandTotal
      }
    });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>Order Summary</h1>

      <h2>Scoops</h2>
      <ul>
        {Object.entries(scoops).map(([flavor, qty]) =>
          qty > 0 ? (
            <li key={flavor}>
              {flavor}: {qty}
            </li>
          ) : null
        )}
      </ul>

      <h2>Toppings</h2>
      <ul>
        {selectedToppings.length === 0 ? (
          <li>None</li>
        ) : (
          selectedToppings.map(topping => <li key={topping}>{topping}</li>)
        )}
      </ul>

      <h2>Grand Total: ${grandTotal?.toFixed(2)}</h2>

      <label>
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
        />
        {' '}I agree to the terms and conditions
      </label>

      <br />
      <button onClick={handleConfirm} disabled={!agreed} style={{ marginTop: '1rem' }}>
        Confirm Order
      </button>
    </div>
  );
}

export default OrderSummary;
