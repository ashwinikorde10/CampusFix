import { useState } from 'react';
import { PriorityBadge, StatusBadge } from './ui';
import { STATUSES, type Report, type Status } from '../types';

type Filter = 'all' | Status;
const FILTERS: Filter[] = ['all', 'Pending', 'In Progress', 'Resolved'];

export function AdminView({ reports, onUpdateStatus }: {
  reports: Report[];
  onUpdateStatus: (id: string, status: Status) => void;
}) {
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = reports
    .filter((r) => filter === 'all' || r.status === filter)
    .slice()
    .reverse();

  return (
    <section className="view" aria-label="Admin dashboard">
      <div className="view__head">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="muted">Review every report and update its status. Changes save instantly.</p>
        </div>
        <div className="filter-group" role="group" aria-label="Filter by status">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter ${filter === f ? 'is-active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : f}
            </button>
          ))}
        </div>
      </div>

      <div className="panel">
        {filtered.length === 0 ? (
          <div className="empty">No reports match this filter.</div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th><th>Issue</th><th>Student</th><th>Location</th>
                  <th>Department</th><th>Priority</th><th>Status</th><th>Update</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id}>
                    <td className="mono cell-strong">{r.id}</td>
                    <td>
                      <div className="cell-strong">{r.title}</div>
                      <div className="cell-muted">{r.category}</div>
                    </td>
                    <td>{r.name}</td>
                    <td className="cell-muted">{r.building} · {r.room}</td>
                    <td>{r.department}</td>
                    <td><PriorityBadge priority={r.priority} /></td>
                    <td><StatusBadge status={r.status} /></td>
                    <td>
                      <select
                        className="status-select"
                        aria-label={`Update status for ${r.id}`}
                        value={r.status}
                        onChange={(e) => onUpdateStatus(r.id, e.target.value as Status)}
                      >
                        {STATUSES.map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
