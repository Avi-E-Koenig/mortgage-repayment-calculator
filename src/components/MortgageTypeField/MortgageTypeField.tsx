import type { Ref } from 'react';
import type { MortgageType } from '../../mortgage';
import './MortgageTypeField.css';

const options: { value: MortgageType; label: string }[] = [
  { value: 'repayment', label: 'Repayment' },
  { value: 'interest-only', label: 'Interest Only' },
];

interface MortgageTypeFieldProps {
  value: MortgageType | '';
  error?: string;
  /** Gets the first radio, so a failed submit can focus the group */
  firstRadioRef?: Ref<HTMLInputElement>;
  onChange: (value: MortgageType) => void;
}

/** The mortgage type as a native radio group in a fieldset. */
export default function MortgageTypeField({
  value,
  error,
  firstRadioRef,
  onChange,
}: MortgageTypeFieldProps) {
  const errorId = 'type-error';

  return (
    <fieldset className="mortgage-type">
      <legend className="mortgage-type__legend">Mortgage Type</legend>
      <div className="mortgage-type__options">
        {options.map((option, index) => (
          <label className="mortgage-type__option" key={option.value}>
            <input
              className="mortgage-type__radio"
              type="radio"
              name="type"
              value={option.value}
              required
              checked={value === option.value}
              ref={index === 0 ? firstRadioRef : undefined}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              onChange={() => onChange(option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
      {error && (
        <p className="mortgage-type__error" id={errorId}>
          {error}
        </p>
      )}
    </fieldset>
  );
}
