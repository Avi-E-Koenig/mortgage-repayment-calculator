import { useState } from 'react';
import CalculatorForm from './components/CalculatorForm/CalculatorForm';
import Results from './components/Results/Results';
import { calculateRepayments, type Repayments } from './mortgage';
import {
  emptyForm,
  validate,
  type FieldName,
  type FormErrors,
  type FormValues,
} from './validation';
import './App.css';

export default function App() {
  // Small pieces of state: what's typed, what's wrong, and the last result.
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [result, setResult] = useState<Repayments | null>(null);
  // Clear All removes everything silently, so the status line says so.
  const [cleared, setCleared] = useState(false);

  // Errors show only after a submit; editing a field clears its own error.
  function handleChange(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors(({ [name]: _cleared, ...rest }) => rest);
    setCleared(false);
  }

  function handleCalculate(): FormErrors {
    const { errors: newErrors, mortgage } = validate(values);
    setErrors(newErrors);
    setResult(mortgage ? calculateRepayments(mortgage) : null);
    setCleared(false);
    return newErrors;
  }

  function handleClear() {
    setValues(emptyForm);
    setErrors({});
    setResult(null);
    setCleared(true);
  }

  return (
    <main className="calculator">
      <CalculatorForm
        values={values}
        errors={errors}
        onChange={handleChange}
        onCalculate={handleCalculate}
        onClear={handleClear}
      />
      <Results result={result} cleared={cleared} />
    </main>
  );
}
