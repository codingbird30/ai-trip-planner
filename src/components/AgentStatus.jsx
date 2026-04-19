export default function AgentStatus({ statuses }) {
  const icon = (state) => {
    if (state === 'done') return '✓';
    if (state === 'working') return '●';
    return '○';
  };

  return (
    <div className="agent-status">
      <div className="agent-status-title">Agents are working...</div>
      <ul>
        {statuses.map((s) => (
          <li key={s.name} className={`agent-row state-${s.state}`}>
            <span className="agent-icon">{icon(s.state)}</span>
            <span className="agent-name">{s.name}</span>
            <span className="agent-state-label">
              {s.state === 'done'
                ? 'Done'
                : s.state === 'working'
                ? 'Working...'
                : 'Queued'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
