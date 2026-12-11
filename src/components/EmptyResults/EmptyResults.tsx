import './EmptyResults.css';

/** What the results panel shows before the first valid calculation. */
export default function EmptyResults() {
  return (
    <div className="empty-results">
      <img
        className="empty-results__image"
        src="./images/illustration-empty.svg"
        alt=""
        width="192"
        height="192"
      />
      <h2 className="empty-results__title" id="results-title">
        Results shown here
      </h2>
      <p className="empty-results__text">
        Complete the form and click “calculate repayments” to see what your monthly repayments would
        be.
      </p>
    </div>
  );
}
