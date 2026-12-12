import type { Mortgage, MortgageType } from './mortgage';

/** What the form holds: the text typed in each field, and the chosen type. */
export interface FormValues {
  amount: string;
  years: string;
  rate: string;
  type: MortgageType | '';
}

export type FieldName = keyof FormValues;
export type FormErrors = Partial<Record<FieldName, string>>;

export const emptyForm: FormValues = { amount: '', years: '', rate: '', type: '' };

/** Field order on the page, so the first invalid one can take focus. */
export const fieldOrder: FieldName[] = ['amount', 'years', 'rate', 'type'];

const REQUIRED = 'This field is required';

type NumberRule = (value: number) => string | undefined;

function checkNumber(text: string, rule: NumberRule): string | undefined {
  if (text.trim() === '') return REQUIRED;
  const value = Number(text.replaceAll(',', '').trim());
  // Number() also accepts "Infinity", which would break the maths
  if (!Number.isFinite(value)) return 'Enter a number';
  return rule(value);
}

/**
 * Checks every field. Returns the errors to show, or the parsed mortgage
 * when there are none.
 */
export function validate(values: FormValues): { errors: FormErrors; mortgage?: Mortgage } {
  const errors: FormErrors = {};

  const amount = checkNumber(values.amount, (v) => (v > 0 ? undefined : 'Enter an amount above 0'));
  const years = checkNumber(values.years, (v) => {
    if (v <= 0) return 'Enter a term above 0';
    // the maths rounds to whole months; 0 months would divide by zero
    if (Math.round(v * 12) < 1) return 'Enter a term of at least 1 month';
    return undefined;
  });
  const rate = checkNumber(values.rate, (v) =>
    v >= 0 && v <= 100 ? undefined : 'Enter a rate from 0 to 100',
  );
  if (amount) errors.amount = amount;
  if (years) errors.years = years;
  if (rate) errors.rate = rate;
  if (values.type === '') errors.type = REQUIRED;

  // the type check repeats so TypeScript narrows values.type to MortgageType below
  if (Object.keys(errors).length > 0 || values.type === '') return { errors };

  const parse = (text: string) => Number(text.replaceAll(',', '').trim());
  return {
    errors: {},
    mortgage: {
      amount: parse(values.amount),
      years: parse(values.years),
      rate: parse(values.rate),
      type: values.type,
    },
  };
}
