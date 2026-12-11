import { describe, expect, it } from 'vitest';
import { calculateRepayments } from './mortgage';

const design = { amount: 300_000, years: 25, rate: 5.25 } as const;

describe('calculateRepayments', () => {
  it('matches the design for a repayment mortgage', () => {
    const { monthly, total } = calculateRepayments({ ...design, type: 'repayment' });
    expect(monthly).toBeCloseTo(1797.74, 2);
    expect(total).toBeCloseTo(539_322.94, 1);
  });

  it('charges only interest each month and repays the loan at the end', () => {
    const { monthly, total } = calculateRepayments({ ...design, type: 'interest-only' });
    expect(monthly).toBeCloseTo(1312.5, 2);
    expect(total).toBeCloseTo(1312.5 * 300 + 300_000, 2);
  });

  it('splits the loan evenly at 0% interest', () => {
    const { monthly, total } = calculateRepayments({ ...design, rate: 0, type: 'repayment' });
    expect(monthly).toBeCloseTo(1000, 2);
    expect(total).toBe(300_000);
  });

  it('rounds a part-year term to whole months', () => {
    const { total } = calculateRepayments({ amount: 1200, years: 0.5, rate: 0, type: 'repayment' });
    expect(total).toBe(1200);
    expect(
      calculateRepayments({ amount: 1200, years: 0.5, rate: 0, type: 'repayment' }).monthly,
    ).toBe(200);
  });
});
