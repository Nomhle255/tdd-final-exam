import './App.css';
import OrderEntry from './pages/orderEntry';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        
        <h1>Ice Cream Order App</h1>
        //add ice cream scoops
        <label>
          <input type="checkbox" name="scoop" />
          Add Scoop
        </label>
        //add toppings
        <label>
          <input type="checkbox" name="topping" />
          Add Topping
        </label>
         //order button
        <button onClick={() => {
          const order = () => {
            // Logic to place the order
            console.log("Order placed");
          }
        order();
      }}>
          Order
        </button>
         //summary information
     
      //accept terms and conditions
        <label>
          <input type="checkbox" name="terms" />
          I accept the terms and conditions
        </label>
         //confirm order
        <button onClick={() => {
          const confirmOrder = () => {
            // Logic to confirm the order
            console.log("Order confirmed");
          }
        confirmOrder();
      }}>
          Confirm
        </button> 
        //navigate to the order summary page
        <button onClick={() => {
          const gotoSummaryPage = () => {
            // Logic to navigate to the summary page
            console.log("Navigating to summary page");
          }
        gotoSummaryPage(); 
      }}>
       Summary
      </button>
      //confirm order number
        <input type="text" placeholder="Order Number" />
        //new order button
        <button onClick={() => {
          const newOrder = () => {
            // Logic to reset the order
            console.log("Starting a new order");
          }
        newOrder();
      }}>
          New 
        </button>

      </header>
    </div>
  );
}

export default OrderEntry;
