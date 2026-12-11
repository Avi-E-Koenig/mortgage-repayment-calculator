import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

const calculate = () => screen.getByRole('button', { name: 'Calculate Repayments' });

describe('the calculator form', () => {
  it('shows no errors before the first submit', () => {
    render(<App />);
    expect(screen.queryByText('This field is required')).not.toBeInTheDocument();
  });

  it('flags every empty field on submit and focuses the first', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(calculate());

    expect(screen.getAllByText('This field is required')).toHaveLength(4);
    const amount = screen.getByLabelText('Mortgage Amount');
    expect(amount).toHaveFocus();
    expect(amount).toHaveAttribute('aria-invalid', 'true');
    expect(amount).toHaveAccessibleDescription('£ This field is required');
    for (const radio of screen.getAllByRole('radio')) {
      expect(radio).toHaveAccessibleDescription('This field is required');
    }
  });

  it('focuses the first invalid field, not just the first field', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Mortgage Amount'), '300000');
    await user.type(screen.getByLabelText('Mortgage Term'), '25');
    await user.click(calculate());
    expect(screen.getByLabelText('Interest Rate')).toHaveFocus();
  });

  it('clears only the edited field’s error', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(calculate());
    await user.type(screen.getByLabelText('Mortgage Amount'), '1');

    expect(screen.getByLabelText('Mortgage Amount')).not.toHaveAttribute('aria-invalid');
    expect(screen.getByLabelText('Mortgage Amount')).toHaveAccessibleDescription('£');
    expect(screen.getAllByText('This field is required')).toHaveLength(3);
  });

  it('keeps an empty field’s error when the user tabs out of it', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(calculate());
    await user.tab(); // focus was on the amount: leave it untouched
    expect(screen.getByLabelText('Mortgage Amount')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getAllByText('This field is required')).toHaveLength(4);
  });

  it('groups the amount’s thousands when leaving the field', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Mortgage Amount'), '300000');
    await user.tab();
    expect(screen.getByLabelText('Mortgage Amount')).toHaveValue('300,000');
  });

  it('clears values and errors with Clear All', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.type(screen.getByLabelText('Mortgage Term'), '25');
    await user.click(screen.getByRole('radio', { name: 'Repayment' }));
    await user.click(calculate());
    await user.click(screen.getByRole('button', { name: 'Clear All' }));

    expect(screen.getByLabelText('Mortgage Term')).toHaveValue('');
    expect(screen.getByRole('radio', { name: 'Repayment' })).not.toBeChecked();
    expect(screen.queryByText('This field is required')).not.toBeInTheDocument();
  });
});
