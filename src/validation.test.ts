import { describe, expect, it } from 'vitest';
import { emptyForm, validate } from './validation';

const valid = { amount: '300,000', years: '25', rate: '5.25', type: 'repayment' } as const;

describe('validate', () => {
  it('marks every empty field as required', () => {
    expect(validate(emptyForm).errors).toEqual({
      amount: 'This field is required',
      years: 'This field is required',
      rate: 'This field is required',
      type: 'This field is required',
    });
  });

  it('parses a valid form, thousands separators included', () => {
    expect(validate(valid)).toEqual({
      errors: {},
      mortgage: { amount: 300_000, years: 25, rate: 5.25, type: 'repayment' },
    });
  });

  it('rejects text that is not a number', () => {
    expect(validate({ ...valid, amount: '12abc' }).errors).toEqual({ amount: 'Enter a number' });
  });

  it('rejects a zero amount or term and a rate outside 0–100', () => {
    expect(validate({ ...valid, amount: '0', years: '0', rate: '101' }).errors).toEqual({
      amount: 'Enter an amount above 0',
      years: 'Enter a term above 0',
      rate: 'Enter a rate from 0 to 100',
    });
    expect(validate({ ...valid, rate: '-1' }).errors).toEqual({
      rate: 'Enter a rate from 0 to 100',
    });
  });

  it('rejects Infinity and a term under one month', () => {
    expect(validate({ ...valid, amount: 'Infinity', rate: '-Infinity' }).errors).toEqual({
      amount: 'Enter a number',
      rate: 'Enter a number',
    });
    expect(validate({ ...valid, years: '0.01' }).errors).toEqual({
      years: 'Enter a term of at least 1 month',
    });
    expect(validate({ ...valid, years: '0.05' }).mortgage?.years).toBe(0.05);
  });

  it('accepts a 0% rate', () => {
    expect(validate({ ...valid, rate: '0' }).mortgage?.rate).toBe(0);
  });
});
