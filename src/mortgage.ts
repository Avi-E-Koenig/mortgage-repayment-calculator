export type MortgageType = 'repayment' | 'interest-only';

export interface Mortgage {
  /** Loan amount in pounds */
  amount: number;
  /** Term in years */
  years: number;
  /** Annual interest rate in percent, e.g. 5.25 */
  rate: number;
  type: MortgageType;
}

export interface Repayments {
  monthly: number;
  total: number;
}

/**
 * Monthly and total repayments for a fixed-rate mortgage with monthly payments.
 * Repayment: the standard annuity formula M = P·r(1+r)^n / ((1+r)^n − 1).
 * Interest only: each month pays the interest (P·r); the loan itself is still
 * repaid at the end of the term, so the total includes it.
 */
export function calculateRepayments({ amount, years, rate, type }: Mortgage): Repayments {
  const months = Math.round(years * 12);
  const monthlyRate = rate / 100 / 12;

  if (type === 'interest-only') {
    const monthly = amount * monthlyRate;
    return { monthly, total: monthly * months + amount };
  }

  // 0% interest: the annuity formula divides by zero, the loan is just split evenly
  if (monthlyRate === 0) {
    return { monthly: amount / months, total: amount };
  }

  const growth = (1 + monthlyRate) ** months;
  const monthly = (amount * monthlyRate * growth) / (growth - 1);
  return { monthly, total: monthly * months };
}
