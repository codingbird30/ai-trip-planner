import { useState, useEffect } from 'react';
import TripForm from './components/TripForm.jsx';
import AgentStatus from './components/AgentStatus.jsx';
import Results from './components/Results.jsx';
import { plannerAgent } from './agents/plannerAgent.js';
import { budgetAgent } from './agents/budgetAgent.js';
import { guideAgent } from './agents/guideAgent.js';

const STORAGE_KEY = 'aiTripPlanner:lastTrip';

export default function App() {
  const [input, setInput] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statuses, setStatuses] = useState([]);
  const [theme, setTheme] = useState('light');
  const [initialForm, setInitialForm] = useState(null);

  // Load last trip from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.input && parsed?.results) {
          setInput(parsed.input);
          setResults(parsed.results);
          setInitialForm(parsed.input);
        }
      }
    } catch (e) {
      // ignore storage errors
    }

    try {
      const savedTheme = localStorage.getItem('aiTripPlanner:theme');
      if (savedTheme === 'dark' || savedTheme === 'light') {
        setTheme(savedTheme);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  // Apply theme to body
  useEffect(() => {
    document.body.dataset.theme = theme;
    try {
      localStorage.setItem('aiTripPlanner:theme', theme);
    } catch (e) {
      // ignore
    }
  }, [theme]);

  const runAgents = async (formInput) => {
    setLoading(true);
    setResults(null);
    setInput(formInput);

    const initialStatuses = [
      { name: 'Planner Agent', state: 'queued' },
      { name: 'Budget Agent', state: 'queued' },
      { name: 'Local Guide Agent', state: 'queued' },
    ];
    setStatuses(initialStatuses);

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    // Planner
    setStatuses((s) =>
      s.map((a, i) => (i === 0 ? { ...a, state: 'working' } : a))
    );
    await wait(700);
    const itinerary = plannerAgent(formInput);
    setStatuses((s) =>
      s.map((a, i) => (i === 0 ? { ...a, state: 'done' } : a))
    );

    // Budget
    setStatuses((s) =>
      s.map((a, i) => (i === 1 ? { ...a, state: 'working' } : a))
    );
    await wait(600);
    const budget = budgetAgent(formInput);
    setStatuses((s) =>
      s.map((a, i) => (i === 1 ? { ...a, state: 'done' } : a))
    );

    // Guide
    setStatuses((s) =>
      s.map((a, i) => (i === 2 ? { ...a, state: 'working' } : a))
    );
    await wait(700);
    const guide = guideAgent(formInput);
    setStatuses((s) =>
      s.map((a, i) => (i === 2 ? { ...a, state: 'done' } : a))
    );

    await wait(300);

    const finalResults = { itinerary, budget, guide };
    setResults(finalResults);
    setLoading(false);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ input: formInput, results: finalResults })
      );
    } catch (e) {
      // storage may be unavailable
    }
  };

  const regenerate = () => {
    if (input) runAgents(input);
  };

  const download = () => {
    if (!results || !input) return;
    const { itinerary, budget, guide } = results;
    const lines = [];
    lines.push(`AI TRIP PLANNER — ${input.destination.toUpperCase()}`);
    lines.push('='.repeat(50));
    lines.push(
      `${input.days} days · ${input.budget} budget · ${input.style} style`
    );
    lines.push('');
    lines.push('ITINERARY');
    lines.push('-'.repeat(50));
    itinerary.forEach((d) => {
      lines.push(`Day ${d.day}: ${d.title}`);
      d.activities.forEach((a) => lines.push(`  - ${a}`));
      lines.push('');
    });
    lines.push('BUDGET BREAKDOWN');
    lines.push('-'.repeat(50));
    lines.push(
      `Stay        ${budget.currency}${budget.breakdown.stay.toLocaleString()}`
    );
    lines.push(
      `Food        ${budget.currency}${budget.breakdown.food.toLocaleString()}`
    );
    lines.push(
      `Transport   ${budget.currency}${budget.breakdown.transport.toLocaleString()}`
    );
    lines.push(
      `Activities  ${budget.currency}${budget.breakdown.activities.toLocaleString()}`
    );
    lines.push(`Total       ${budget.currency}${budget.total.toLocaleString()}`);
    lines.push('');
    lines.push('TOP PLACES');
    lines.push('-'.repeat(50));
    guide.places.forEach((p, i) => lines.push(`${i + 1}. ${p}`));
    lines.push('');
    lines.push('LOCAL TIPS');
    lines.push('-'.repeat(50));
    guide.tips.forEach((t) => lines.push(`${t.category}: ${t.tip}`));

    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trip-${input.destination
      .replace(/\s+/g, '-')
      .toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark">◆</div>
          <div>
            <h1>AI Trip Planner</h1>
            <p className="subtitle">Multi-agent travel planning</p>
          </div>
        </div>
        <button
          className="theme-toggle"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          aria-label="Toggle theme"
        >
          {theme === 'light' ? 'Dark' : 'Light'} mode
        </button>
      </header>

      <main className="app-main">
        <TripForm
          initial={initialForm}
          onSubmit={runAgents}
          loading={loading}
        />

        {loading && <AgentStatus statuses={statuses} />}

        {!loading && results && input && (
          <Results
            results={results}
            input={input}
            onDownload={download}
            onRegenerate={regenerate}
          />
        )}

        {!loading && !results && (
          <div className="empty-state card">
            <p>
              Fill in the form above and click <strong>Plan My Trip</strong> to
              see a full itinerary, budget estimate, and local tips.
            </p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <span>
          Simulated multi-agent workflow · Data is generated deterministically
        </span>
      </footer>
    </div>
  );
}
