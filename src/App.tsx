import { useState } from 'react';
import CalculatorForm from './components/CalculatorForm/CalculatorForm';
import {
  emptyForm,
  validate,
  type FieldName,
  type FormErrors,
  type FormValues,
} from './validation';
import './App.css';

export default function App() {
  // Small pieces of state: what's typed and what's wrong.
  const [values, setValues] = useState<FormValues>(emptyForm);
  const [errors, setErrors] = useState<FormErrors>({});

  // Errors show only after a submit; editing a field clears its own error.
  function handleChange(name: FieldName, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors(({ [name]: _cleared, ...rest }) => rest);
  }

  function handleCalculate(): FormErrors {
    const { errors: newErrors } = validate(values);
    setErrors(newErrors);
    return newErrors;
  }

  function handleClear() {
    setValues(emptyForm);
    setErrors({});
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
    </main>
  );
}
