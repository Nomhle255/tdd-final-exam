import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

describe('<App /> tests', () => {
  it('renders <App />', () => {
    render(<App />);
  });
    //add ice cream scoops and toppings
    it('adds scoops and toppings', async () => {
        render(<App />);
        const scoopButton = screen.getByRole('checkbox', { name: /add scoop/i });
        const toppingButton = screen.getByRole('checkbox', { name: /add topping/i });

        await userEvent.click(scoopButton);
        await userEvent.click(toppingButton);
        // Check that the scoops and toppings are checked
        expect(scoopButton).toBeChecked();
        expect(toppingButton).toBeChecked();
    });
    //find and click order button
    it('finds and clicks order button', async () => {
        render(<App />);
        const orderButton = screen.getByRole('button', { name: /order/i});
        await userEvent.click(orderButton);
    });
    //check summary information based on order
    it('checks summary information based on order', () => {
        render(<App />);
        const summaryHeading = screen.getByRole('heading', { name: /summary/i });
        expect(summaryHeading).toBeInTheDocument();
        
        // Check that the scoops and toppings are displayed in the summary
        const scoopSummary = screen.getByText(/scoops/i);
        const toppingSummary = screen.getByText(/toppings/i);
        expect(scoopSummary).toBeInTheDocument();
        expect(toppingSummary).toBeInTheDocument();
    });
    //accept terms and conditions and click button to confirm order
    it('accepts terms and conditions and confirms order', async () => {
        render(<App />);
        const termsCheckbox = await screen.getByRole('checkbox', { name: /i accept the terms and conditions/i });
      //  expect(termsCheckbox).toBeInTheDocument();
        await userEvent.click(termsCheckbox);
        const confirmButton = await screen.findByRole('button', { name: /confirm/i });
        await userEvent.click(confirmButton);
    });
    //confirm order number on confirmation page
    it('confirms order number on confirmation page', () => {
        render(<App />);
        const orderNumber = screen.getByText(/order number/i);
        expect(orderNumber).toBeInTheDocument();
    });
    //click"new" button on confirmation page
    it('clicks "new" button on confirmation page', async () => {
        render(<App />);
        const newOrderButton = screen.getByRole('button', { name: /new/i });
        await userEvent.click(newOrderButton);
    });
    //check that scoops and toppings are reset
    it('checks that scoops and toppings are reset', () => {
        render(<App />);
        const scoopButton = screen.getByRole('checkbox', { name: /add scoop/i });
        const toppingButton = screen.getByRole('checkbox', { name: /add topping/i });
        expect(scoopButton).not.toBeChecked();
        expect(toppingButton).not.toBeChecked();
    });
});