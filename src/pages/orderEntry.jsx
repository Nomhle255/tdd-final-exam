import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SCOOP_PRICE = 2.5;
const TOPPING_PRICE = 1.0;
const TOPPINGS = ['Sprinkles', 'Nuts', 'Cherry', 'Whipped Cream'];

function OrderEntry() {
  const navigate = useNavigate();

  const [scoops, setScoops] = useState({
    chocolate: 0,
    vanilla: 0,
    strawberry: 0
  });

  const [selectedToppings, setSelectedToppings] = useState([]);

  const handleScoopChange = (flavor, value) => {
    setScoops(prev => ({
      ...prev,
      [flavor]: Math.max(0, parseInt(value) || 0)
    }));
  };

  const handleToppingChange = (toppingName) => {
    setSelectedToppings(prev =>
      prev.includes(toppingName)
        ? prev.filter(name => name !== toppingName)
        : [...prev, toppingName]
    );
  };

  const scoopTotal = Object.values(scoops).reduce((sum, qty) => sum + qty * SCOOP_PRICE, 0);
  const toppingTotal = selectedToppings.length * TOPPING_PRICE;
  const grandTotal = scoopTotal + toppingTotal;

  const handleOrder = () => {
    navigate('/summary', {
      state: {
        scoops,
        selectedToppings,
        grandTotal
      }
    });
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>🍦 Ice Cream Order</h1>

      <h2>Scoops (${SCOOP_PRICE.toFixed(2)} each)</h2>
      {Object.keys(scoops).map(flavor => (
        <div key={flavor}>
          <label>
            {flavor.charAt(0).toUpperCase() + flavor.slice(1)}:
            <input
              type="number"
              min="0"
              value={scoops[flavor]}
              onChange={(e) => handleScoopChange(flavor, e.target.value)}
              style={{ marginLeft: '0.5rem' }}
            />
          </label>
        </div>
      ))}

      <h2>Toppings (${TOPPING_PRICE.toFixed(2)} each)</h2>
      {TOPPINGS.map((name) => (
        <div key={name}>
          <label>
            <input
              type="checkbox"
              checked={selectedToppings.includes(name)}
              onChange={() => handleToppingChange(name)}
            />
            {` ${name}`}
          </label>
        </div>
      ))}

      <hr />
      <h2>Grand Total: ${grandTotal.toFixed(2)}</h2>
      <button onClick={handleOrder}>Order Now</button>
    </div>
  );
}

export default OrderEntry;
