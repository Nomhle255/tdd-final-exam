import React, { useState, useEffect } from 'react';

const SCOOP_PRICE = 2.5;
const TOPPING_PRICE = 1.0;

function OrderEntry({ setOrderPhase, setOrderData }) {
  const [scoops, setScoops] = useState({});
  const [toppings, setToppings] = useState([]);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [availableScoops, setAvailableScoops] = useState([]);
  const [availableToppings, setAvailableToppings] = useState([]);

  // Fetch scoop options
  useEffect(() => {
    fetch("http://localhost:3030/scoops")
      .then(res => res.json())
      .then(data => {
        const initialScoops = {};
        data.forEach(({ name }) => {
          initialScoops[name.toLowerCase()] = 0;
        });
        setScoops(initialScoops);
        setAvailableScoops(data);
      });
  }, []);

  // Fetch topping options
  useEffect(() => {
    fetch("http://localhost:3030/toppings")
      .then(res => res.json())
      .then(data => {
        setAvailableToppings(data);
      });
  }, []);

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
    setOrderData({ scoops, selectedToppings, grandTotal });
    setOrderPhase('summary');
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h2>Scoops (${SCOOP_PRICE.toFixed(2)} each)</h2>
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        {availableScoops.map(({ name, imagePath }) => {
          const flavorKey = name.toLowerCase();
          return (
            <div key={name} style={{ textAlign: 'center' }}>
              <img
                src={imagePath}
                alt={`${name} scoop`}
                style={{ width: '100px', height: '100px', objectFit: 'cover' }}
              />
              <label>
                {name}:
                <input
                  type="number"
                  min="0"
                  value={scoops[flavorKey] || 0}
                  onChange={(e) => handleScoopChange(flavorKey, e.target.value)}
                  style={{ marginLeft: '0.5rem', width: '60px' }}
                />
              </label>
            </div>
          );
        })}
      </div>

      <h2 style={{ marginTop: '2rem' }}>Toppings (${TOPPING_PRICE.toFixed(2)} each)</h2>
      <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        {availableToppings.map(({ name, imagePath }) => (
          <div key={name} style={{ textAlign: 'center' }}>
            <img
              src={imagePath}
              alt={`${name}`}
              style={{ width: '100px', height: '100px', objectFit: 'cover' }}
            />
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
      </div>

      <hr />
      <h2>Grand Total: ${grandTotal.toFixed(2)}</h2>
      <button onClick={handleOrder}>Order Now</button>
    </div>
  );
}

export default OrderEntry;
