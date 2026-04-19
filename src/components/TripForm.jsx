import { useState, useEffect } from 'react';

export default function TripForm({ initial, onSubmit, loading }) {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState('Medium');
  const [style, setStyle] = useState('Cultural');
  const [error, setError] = useState('');

  // Hydrate from initial (e.g., loaded from localStorage)
  useEffect(() => {
    if (initial) {
      setDestination(initial.destination || '');
      setDays(initial.days || 3);
      setBudget(initial.budget || 'Medium');
      setStyle(initial.style || 'Cultural');
    }
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();
    if (!destination.trim()) {
      setError('Please enter a destination.');
      return;
    }
    const dayNum = Number(days);
    if (!dayNum || dayNum < 1) {
      setError('Number of days must be at least 1.');
      return;
    }
    if (dayNum > 30) {
      setError('Please keep the trip to 30 days or fewer.');
      return;
    }
    setError('');
    onSubmit({
      destination: destination.trim(),
      days: dayNum,
      budget,
      style,
    });
  };

  return (
    <form className="card trip-form" onSubmit={submit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="destination">Destination</label>
          <input
            id="destination"
            type="text"
            placeholder="e.g. Kyoto, Lisbon, Goa"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            disabled={loading}
          />
        </div>
        <div className="field">
          <label htmlFor="days">Number of days</label>
          <input
            id="days"
            type="number"
            min="1"
            max="30"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            disabled={loading}
          />
        </div>
        <div className="field">
          <label htmlFor="budget">Budget</label>
          <select
            id="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            disabled={loading}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="style">Travel style</label>
          <select
            id="style"
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            disabled={loading}
          >
            <option>Relaxed</option>
            <option>Adventure</option>
            <option>Cultural</option>
          </select>
        </div>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="form-actions">
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Planning...' : 'Plan My Trip'}
        </button>
      </div>
    </form>
  );
}
