import { useRef, type FormEvent } from 'react';
import { groupThousands } from '../../format';
import type { MortgageType } from '../../mortgage';
import { fieldOrder, type FieldName, type FormErrors, type FormValues } from '../../validation';
import MortgageTypeField from '../MortgageTypeField/MortgageTypeField';
import NumberField from '../NumberField/NumberField';
import './CalculatorForm.css';

interface CalculatorFormProps {
  values: FormValues;
  errors: FormErrors;
  onChange: (name: FieldName, value: string) => void;
  /** Validates and calculates; returns the errors so the form can move focus */
  onCalculate: () => FormErrors;
  onClear: () => void;
}

/** The mortgage form. Values and errors live in App; this owns focus only. */
export default function CalculatorForm({
  values,
  errors,
  onChange,
  onCalculate,
  onClear,
}: CalculatorFormProps) {
  const inputs = useRef<Partial<Record<FieldName, HTMLInputElement | null>>>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const newErrors = onCalculate();
    // Errors aren't announced live: focus goes to the first invalid field,
    // whose name, state and message are read out together.
    const firstInvalid = fieldOrder.find((name) => newErrors[name]);
    if (firstInvalid) inputs.current[firstInvalid]?.focus();
  }

  return (
    <form className="calculator-form" noValidate onSubmit={handleSubmit}>
      <div className="calculator-form__header">
        <h1 className="calculator-form__title">Mortgage Calculator</h1>
        <button className="calculator-form__clear" type="button" onClick={onClear}>
          Clear All
        </button>
      </div>

      <div className="calculator-form__fields">
        <NumberField
          id="amount"
          label="Mortgage Amount"
          affix="£"
          affixPosition="prefix"
          inputMode="decimal"
          value={values.amount}
          error={errors.amount}
          inputRef={(el) => {
            inputs.current.amount = el;
          }}
          onChange={(value) => onChange('amount', value)}
          onBlur={() => {
            // Only a real change may clear the error: tabbing out of an
            // empty, flagged field must leave it flagged.
            const grouped = groupThousands(values.amount);
            if (grouped !== values.amount) onChange('amount', grouped);
          }}
        />
        <div className="calculator-form__pair">
          <NumberField
            id="years"
            label="Mortgage Term"
            affix="years"
            affixPosition="suffix"
            inputMode="decimal"
            value={values.years}
            error={errors.years}
            inputRef={(el) => {
              inputs.current.years = el;
            }}
            onChange={(value) => onChange('years', value)}
          />
          <NumberField
            id="rate"
            label="Interest Rate"
            affix="%"
            affixPosition="suffix"
            inputMode="decimal"
            value={values.rate}
            error={errors.rate}
            inputRef={(el) => {
              inputs.current.rate = el;
            }}
            onChange={(value) => onChange('rate', value)}
          />
        </div>
        <MortgageTypeField
          value={values.type}
          error={errors.type}
          firstRadioRef={(el) => {
            inputs.current.type = el;
          }}
          onChange={(value: MortgageType) => onChange('type', value)}
        />
      </div>

      <button className="calculator-form__submit" type="submit">
        <img src="./images/icon-calculator.svg" alt="" width="24" height="24" />
        Calculate Repayments
      </button>
    </form>
  );
}
