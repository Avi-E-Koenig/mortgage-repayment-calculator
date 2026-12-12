import { formatPounds } from '../../format';
import type { Repayments } from '../../mortgage';
import EmptyResults from '../EmptyResults/EmptyResults';
import ResultsSummary from '../ResultsSummary/ResultsSummary';
import './Results.css';

interface ResultsProps {
  result: Repayments | null;
  /** True right after Clear All, until the form is used again */
  cleared: boolean;
}

/** The dark results panel: the empty prompt until a valid submit, then the figures. */
export default function Results({ result, cleared }: ResultsProps) {
  return (
    <section className="results" aria-labelledby="results-title">
      {result ? <ResultsSummary result={result} /> : <EmptyResults />}
      {/* Present from load so screen readers hear each new result; focus
          stays on the button, so nothing else would tell them it changed.
          Clear All is announced the same way. */}
      <p className="visually-hidden" role="status">
        {result &&
          `Your monthly repayments: ${formatPounds(result.monthly)}. Total you'll repay over the term: ${formatPounds(result.total)}.`}
        {cleared && 'Form cleared'}
      </p>
    </section>
  );
}
