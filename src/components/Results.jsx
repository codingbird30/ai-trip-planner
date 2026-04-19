export default function Results({ results, input, onDownload, onRegenerate }) {
  const { itinerary, budget, guide } = results;
  const currency = budget.currency;

  return (
    <div className="results">
      <div className="results-header">
        <div>
          <h2>Trip plan for {input.destination}</h2>
          <p className="results-sub">
            {input.days} {input.days === 1 ? 'day' : 'days'} · {input.budget} budget · {input.style}
          </p>
        </div>
        <div className="results-actions">
          <button className="btn-secondary" onClick={onRegenerate}>
            Regenerate
          </button>
          <button className="btn-secondary" onClick={onDownload}>
            Download
          </button>
        </div>
      </div>

      <section className="card">
        <div className="card-header">
          <h3>Itinerary</h3>
          <span className="card-tag">Planner Agent</span>
        </div>
        <div className="itinerary-list">
          {itinerary.map((d) => (
            <div className="itinerary-day" key={d.day}>
              <div className="day-label">
                <span className="day-num">Day {d.day}</span>
                <span className="day-title">{d.title}</span>
              </div>
              <ul>
                {d.activities.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="card-header">
          <h3>Budget breakdown</h3>
          <span className="card-tag">Budget Agent</span>
        </div>
        <table className="budget-table">
          <tbody>
            <tr>
              <td>Stay</td>
              <td className="num">
                {currency}
                {budget.breakdown.stay.toLocaleString()}
              </td>
            </tr>
            <tr>
              <td>Food</td>
              <td className="num">
                {currency}
                {budget.breakdown.food.toLocaleString()}
              </td>
            </tr>
            <tr>
              <td>Transport</td>
              <td className="num">
                {currency}
                {budget.breakdown.transport.toLocaleString()}
              </td>
            </tr>
            <tr>
              <td>Activities</td>
              <td className="num">
                {currency}
                {budget.breakdown.activities.toLocaleString()}
              </td>
            </tr>
            <tr className="total-row">
              <td>Total estimate</td>
              <td className="num">
                {currency}
                {budget.total.toLocaleString()}
              </td>
            </tr>
          </tbody>
        </table>
        <p className="budget-note">
          Rough estimate per person. Actual costs vary by season and preferences.
        </p>
      </section>

      <section className="card">
        <div className="card-header">
          <h3>Local tips</h3>
          <span className="card-tag">Local Guide Agent</span>
        </div>
        <div className="guide-section">
          <h4>Top 5 places to visit</h4>
          <ul className="places-list">
            {guide.places.map((p, i) => (
              <li key={i}>
                <span className="place-num">{i + 1}</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="guide-section">
          <h4>Tips from a local</h4>
          <ul className="tips-list">
            {guide.tips.map((t, i) => (
              <li key={i}>
                <span className="tip-cat">{t.category}:</span> {t.tip}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
