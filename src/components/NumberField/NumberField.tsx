import type { HTMLAttributes, Ref } from 'react';
import './NumberField.css';

interface NumberFieldProps {
  id: string;
  label: string;
  /** Unit shown in the box: "£" before the input, "years" or "%" after it */
  affix: string;
  affixPosition: 'prefix' | 'suffix';
  value: string;
  error?: string;
  inputMode: HTMLAttributes<HTMLInputElement>['inputMode'];
  inputRef?: Ref<HTMLInputElement>;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

/** A labelled text input for a number, with its unit beside it and an error below. */
export default function NumberField({
  id,
  label,
  affix,
  affixPosition,
  value,
  error,
  inputMode,
  inputRef,
  onChange,
  onBlur,
}: NumberFieldProps) {
  const affixId = `${id}-unit`;
  const errorId = `${id}-error`;
  // The unit is part of the description ("Mortgage Amount, £"); the error
  // joins it only while it shows, so a valid field isn't described by nothing.
  const describedBy = error ? `${affixId} ${errorId}` : affixId;
  const affixEl = (
    <span className="number-field__affix" id={affixId}>
      {affix}
    </span>
  );

  return (
    <div className={`number-field${error ? ' number-field--invalid' : ''}`}>
      <label className="number-field__label" htmlFor={id}>
        {label}
      </label>
      <div className={`number-field__box number-field__box--${affixPosition}`}>
        {affixPosition === 'prefix' && affixEl}
        <input
          className="number-field__input"
          id={id}
          name={id}
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          required
          value={value}
          ref={inputRef}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
          onBlur={onBlur}
        />
        {affixPosition === 'suffix' && affixEl}
      </div>
      {error && (
        <p className="number-field__error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}
