import { useState } from 'react';
import { PriorityBadge, StatusBadge } from './ui';
import type { Report } from '../types';

export function TrackView({ reports }: { reports: Report[] }) {
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');
  const [found, setFound] = useState<Report | null>(null);
  const [searched, setSearched] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim().toUpperCase();

    if (!q) {
      setError('Please enter your Issue ID.');
      setFound(null);
      setSearched(false);
      return;
    }

    const match = reports.find((r) => r.id.toUpperCase() === q) ?? null;
    setFound(match);
    setError(match ? '' : `No issue found with ID "${q}". Check the ID and try again.`);
    setSearched(true);
  }

  const steps = found
    ? [
        { name: 'Submitted', done: true },
        { name: 'In Progress', done: found.status !== 'Pending' },
        { name: 'Resolved', done: found.status === 'Resolved' },
      ]
    : [];

  return (
    <section className="view" aria-label="Track issue">
      <div className="view__head">
        <div>
          <h1>Track Your Issue</h1>
          <p className="muted">Enter the Issue ID you received when submitting (e.g. CF-2025-001).</p>
        </div>
      </div>

      <div className="panel track-panel">
        <form className="track-form" onSubmit={handleSubmit} noValidate>
          <input
            type="text"
            placeholder="Enter Issue ID e.g. CF-2025-001"
            autoComplete="off"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setError(''); }}
          />
          <button className="btn btn--primary" type="submit">Track</button>
        </form>
        {error && <div className="field__error track-error">{error}</div>}

        {searched && found && (
          <div className="track-result">
            <div className="panel">
              <div className="track-card__head">
                <div>
                  <h2 className="mono">{found.id}</h2>
                  <p className="muted">{found.title}</p>
                </div>
                <StatusBadge status={found.status} />
              </div>

              <ul className="track-steps">
                {steps.map((s) => (
                  <li key={s.name} className={s.done ? 'done' : ''}>
                    <span className="step-dot">✓</span>{s.name}
                  </li>
                ))}
              </ul>

              <div className="engine__row"><span className="engine__label">Department</span><span className="engine__value">{found.department}</span></div>
              <div className="engine__row"><span className="engine__label">Priority</span><span className="engine__value"><PriorityBadge priority={found.priority} /></span></div>
              <div className="engine__row"><span className="engine__label">Recommended Action</span><span className="engine__value">{found.action}</span></div>
              <div className="engine__row"><span className="engine__label">Reported by</span><span className="engine__value">{found.name}</span></div>
              <div className="engine__row"><span className="engine__label">Location</span><span className="engine__value">{found.building} · {found.room}</span></div>

              <div className="engine__why">
                <h3>Why this priority?</h3>
                <ul>
                  {found.reasons.map((reason, i) => <li key={i}>{reason}</li>)}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
