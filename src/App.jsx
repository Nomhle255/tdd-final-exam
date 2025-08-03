import React, { useState } from 'react';
import './App.css';
import OrderEntry from './pages/orderEntry';
import OrderSummary from './pages/orderSummary';
import OrderConfirmation from './pages/orderConfirmation';

function App() {
  const [orderPhase, setOrderPhase] = useState('entry');
  const [orderData, setOrderData] = useState({});

  let Component;
  switch (orderPhase) {
    case 'entry':
      Component = <OrderEntry setOrderPhase={setOrderPhase} setOrderData={setOrderData} />;
      break;
    case 'summary':
      Component = <OrderSummary setOrderPhase={setOrderPhase} orderData={orderData} />;
      break;
    case 'confirmation':
      Component = <OrderConfirmation setOrderPhase={setOrderPhase} />;
      break;
    default:
      Component = <OrderEntry setOrderPhase={setOrderPhase} setOrderData={setOrderData} />;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Ice Cream Order App</h1>
        {Component}
      </header>
    </div>
  );
}

export default App;
