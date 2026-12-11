import { formatPounds } from '../../format';
import type { Repayments } from '../../mortgage';
import './ResultsSummary.css';

interface ResultsSummaryProps {
  result: Repayments;
}

/** The calculated monthly and total repayments. */
export default function ResultsSummary({ result }: ResultsSummaryProps) {
  return (
    <div className="results-summary">
      <div className="results-summary__intro">
        <h2 className="results-summary__title" id="results-title">
          Your results
        </h2>
        <p className="results-summary__text">
          Your results are shown below based on the information you provided. To adjust the results,
          edit the form and click “calculate repayments” again.
        </p>
      </div>
      <dl className="results-summary__figures">
        <div className="results-summary__figure">
          <dt>Your monthly repayments</dt>
          <dd className="results-summary__monthly">{formatPounds(result.monthly)}</dd>
        </div>
        <div className="results-summary__figure">
          <dt>Total you'll repay over the term</dt>
          <dd className="results-summary__total">{formatPounds(result.total)}</dd>
        </div>
      </dl>
    </div>
  );
}
