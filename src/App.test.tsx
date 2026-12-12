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

async function fillDesignExample(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Mortgage Amount'), '300000');
  await user.type(screen.getByLabelText('Mortgage Term'), '25');
  await user.type(screen.getByLabelText('Interest Rate'), '5.25');
  await user.click(screen.getByRole('radio', { name: 'Repayment' }));
}

describe('the results panel', () => {
  it('prompts for input until the first valid submit', () => {
    render(<App />);
    expect(screen.getByRole('region', { name: 'Results shown here' })).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('shows and announces the design’s figures', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillDesignExample(user);
    await user.click(calculate());

    const results = screen.getByRole('region', { name: 'Your results' });
    expect(results).toHaveTextContent('£1,797.74');
    expect(results).toHaveTextContent('£539,322.94');
    expect(screen.getByRole('status')).toHaveTextContent(
      "Your monthly repayments: £1,797.74. Total you'll repay over the term: £539,322.94.",
    );
  });

  it('shows the interest-only figures for that type', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillDesignExample(user);
    await user.click(screen.getByRole('radio', { name: 'Interest Only' }));
    await user.click(calculate());
    expect(screen.getByRole('region', { name: 'Your results' })).toHaveTextContent('£1,312.50');
  });

  it('drops the old result when a later submit is invalid, and on Clear All', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillDesignExample(user);
    await user.click(calculate());
    await user.clear(screen.getByLabelText('Mortgage Term'));
    await user.click(calculate());
    expect(screen.getByRole('region', { name: 'Results shown here' })).toBeInTheDocument();

    await user.type(screen.getByLabelText('Mortgage Term'), '25');
    await user.click(calculate());
    await user.click(screen.getByRole('button', { name: 'Clear All' }));
    expect(screen.getByRole('region', { name: 'Results shown here' })).toBeInTheDocument();
  });

  it('announces Clear All, and drops the message once the form is used again', async () => {
    const user = userEvent.setup();
    render(<App />);
    await fillDesignExample(user);
    await user.click(calculate());
    await user.click(screen.getByRole('button', { name: 'Clear All' }));
    expect(screen.getByRole('status')).toHaveTextContent('Form cleared');

    await user.type(screen.getByLabelText('Mortgage Term'), '2');
    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });
});
