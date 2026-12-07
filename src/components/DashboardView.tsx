import { PriorityBadge, StatusBadge } from './ui';
import type { Report } from '../types';

/** Newest first, capped at 6 rows. */
export function DashboardView({ reports, onResetDemo }: { reports: Report[]; onResetDemo: () => void }) {
  const total = reports.length;
  const pending = reports.filter((r) => r.status === 'Pending').length;
  const resolved = reports.filter((r) => r.status === 'Resolved').length;
  const high = reports.filter((r) => r.priority === 'High' || r.priority === 'Emergency').length;

  const recent = [...reports].reverse().slice(0, 6);

  return (
    <section className="view" aria-label="Dashboard">
      <div className="view__head">
        <div>
          <h1>Campus Overview</h1>
          <p className="muted">Live statistics from every report submitted across campus.</p>
        </div>
        <div className="view__head-actions">
          <button className="btn btn--outline" onClick={onResetDemo}>Reset demo data</button>
        </div>
      </div>

      <div className="stat-grid">
        <StatCard tone="total" value={total} label="Total Reports"
          icon={<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />} />
        <StatCard tone="pending" value={pending} label="Pending"
          icon={<><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>} />
        <StatCard tone="resolved" value={resolved} label="Resolved"
          icon={<path d="M20 6L9 17l-5-5" />} />
        <StatCard tone="high" value={high} label="High Priority"
          icon={<><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" /><path d="M12 9v4M12 17h.01" /></>} />
      </div>

      <div className="panel">
        <div className="panel__head">
          <h2>Recent Reports</h2>
        </div>
        {recent.length === 0 ? (
          <div className="empty">No reports yet. Submit the first one from the Report Issue tab.</div>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th><th>Issue</th><th>Location</th><th>Department</th><th>Priority</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((r) => (
                  <tr key={r.id}>
                    <td className="mono cell-strong">{r.id}</td>
                    <td className="cell-strong">{r.title}</td>
                    <td className="cell-muted">{r.building} · {r.room}</td>
                    <td>{r.department}</td>
                    <td><PriorityBadge priority={r.priority} /></td>
                    <td><StatusBadge status={r.status} /></td>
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

function StatCard({ tone, value, label, icon }: {
  tone: 'total' | 'pending' | 'resolved' | 'high';
  value: number;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="stat-card">
      <div className={`stat-card__icon stat-card__icon--${tone}`}>
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {icon}
        </svg>
      </div>
      <div>
        <div className="stat-card__value">{value}</div>
        <div className="stat-card__label">{label}</div>
      </div>
    </div>
  );
}
