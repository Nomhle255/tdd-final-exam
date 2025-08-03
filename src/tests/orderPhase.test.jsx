import React from 'react';
import { render, screen } from '@testing-library/react';
import App from '../App';
import userEvent from '@testing-library/user-event';

describe('<App /> tests', () => {
  it('renders <App />', () => {
      render(<App />);
  });
  it('allows user to select scoops and toppings in OrderEntry and go to summary', async () => {
    render(<App />);

    const vanillaInput = screen.getByLabelText(/vanilla/i);
    userEvent.clear(vanillaInput);
    userEvent.type(vanillaInput, '2');

    const sprinklesCheckbox = screen.getByLabelText(/sprinkles/i);
    userEvent.click(sprinklesCheckbox);

    const orderButton = screen.getByRole('button', { name: /order now/i });
    userEvent.click(orderButton);

    expect(screen.getByRole('heading', { name: /order summary/i })).toBeInTheDocument();
  });

  it('displays correct scoop and topping summary in OrderSummary', async () => {
    render(<App />);

    const chocolateInput = screen.getByLabelText(/chocolate/i);
    userEvent.clear(chocolateInput);
    userEvent.type(chocolateInput, '1');

    const nutsCheckbox = screen.getByLabelText(/nuts/i);
    userEvent.click(nutsCheckbox);

    const orderButton = screen.getByRole('button', { name: /order now/i });
    userEvent.click(orderButton);

    expect(screen.getByText(/chocolate: 1/i)).toBeInTheDocument();
    expect(screen.getByText(/nuts/i)).toBeInTheDocument();
    expect(screen.getByText(/grand total/i)).toBeInTheDocument();
  });

  it('requires user to accept terms before confirming order', async () => {
    render(<App />);

    const vanillaInput = screen.getByLabelText(/vanilla/i);
    userEvent.clear(vanillaInput);
    userEvent.type(vanillaInput, '1');

    const orderButton = screen.getByRole('button', { name: /order now/i });
    userEvent.click(orderButton);

    const confirmButton = screen.getByRole('button', { name: /confirm order/i });
    expect(confirmButton).toBeDisabled();

    const checkbox = screen.getByRole('checkbox', { name: /terms and conditions/i });
    userEvent.click(checkbox);

    expect(confirmButton).toBeEnabled();
  });

  it('shows confirmation page with order number after confirming', async () => {
    render(<App />);

    const strawberryInput = screen.getByLabelText(/strawberry/i);
    userEvent.clear(strawberryInput);
    userEvent.type(strawberryInput, '1');

    const orderButton = screen.getByRole('button', { name: /order now/i });
    userEvent.click(orderButton);

    const checkbox = screen.getByRole('checkbox', { name: /terms and conditions/i });
    userEvent.click(checkbox);

    const confirmButton = screen.getByRole('button', { name: /confirm order/i });
    userEvent.click(confirmButton);

    expect(screen.getByRole('heading', { name: /thank you/i })).toBeInTheDocument();
    expect(screen.getByText(/order number/i)).toBeInTheDocument();
  });

  it('navigates back to OrderEntry after clicking Start New Order', async () => {
    render(<App />);

    const vanillaInput = screen.getByLabelText(/vanilla/i);
    userEvent.clear(vanillaInput);
    userEvent.type(vanillaInput, '1');

    const orderButton = screen.getByRole('button', { name: /order now/i });
    userEvent.click(orderButton);

    const checkbox = screen.getByRole('checkbox', { name: /terms and conditions/i });
    userEvent.click(checkbox);

    const confirmButton = screen.getByRole('button', { name: /confirm order/i });
    userEvent.click(confirmButton);

    const newOrderButton = screen.getByRole('button', { name: /start new order/i });
    userEvent.click(newOrderButton);

    expect(screen.getByRole('button', { name: /order now/i })).toBeInTheDocument();
  });

});
