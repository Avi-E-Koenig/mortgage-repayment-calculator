const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const grouped = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 2 });

/** 1797.7384 → "£1,797.74" */
export function formatPounds(amount: number): string {
  return pounds.format(amount);
}

/**
 * Groups the thousands of a typed amount ("300000" → "300,000") and leaves
 * anything that isn't a plain number untouched, so validation can flag it.
 */
export function groupThousands(input: string): string {
  const value = Number(input.replaceAll(',', '').trim());
  return input.trim() === '' || Number.isNaN(value) ? input : grouped.format(value);
}
