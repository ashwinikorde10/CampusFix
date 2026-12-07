import { useEffect, useRef } from 'react';
import type { Report } from '../types';

interface BarDatum {
  label: string;
  count: number;
}

function countBy(reports: Report[], key: 'category' | 'building' | 'priority' | 'status'): BarDatum[] {
  const counts = new Map<string, number>();
  for (const r of reports) {
    const value = r[key] ?? 'Unknown';
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count);
}

/** Animated horizontal bar chart rendered with plain divs. */
function BarChart({ data, colorClass }: { data: BarDatum[]; colorClass: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // Animate widths in on mount so the CSS transition plays.
  useEffect(() => {
    const bars = ref.current?.querySelectorAll<HTMLDivElement>('.bar-fill');
    if (!bars) return;
    const raf = requestAnimationFrame(() => {
      bars.forEach((bar) => {
        bar.style.width = bar.dataset.width + '%';
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [data]);

  if (data.length === 0) return <div className="empty">No data yet.</div>;

  const max = data[0].count;

  return (
    <div className="bar-chart" ref={ref}>
      {data.map(({ label, count }) => (
        <div className="bar-row" key={label}>
          <div className="bar-row__top">
            <span>{label}</span>
            <span className="bar-row__count">{count}</span>
          </div>
          <div className="bar-track">
            <div className={`bar-fill ${colorClass}`} data-width={Math.round((count / max) * 100)} />
          </div>
        </div>
      ))}
    </div>
  );
}

export function AnalyticsView({ reports }: { reports: Report[] }) {
  return (
    <section className="view" aria-label="Analytics">
      <div className="view__head">
        <div>
          <h1>Analytics</h1>
          <p className="muted">Where problems cluster and what kinds of problems occur most.</p>
        </div>
      </div>

      <div className="analytics-grid">
        <div className="panel">
          <h2>Issues by Category</h2>
          <BarChart data={countBy(reports, 'category')} colorClass="" />
        </div>

        <div className="panel">
          <h2>Most Affected Locations</h2>
          <BarChart data={countBy(reports, 'building')} colorClass="bar-fill--green" />
        </div>

        <div className="panel">
          <h2>Priority Breakdown</h2>
          <BarChart data={countBy(reports, 'priority')} colorClass="bar-fill--amber" />
        </div>

        <div className="panel">
          <h2>Status Breakdown</h2>
          <BarChart data={countBy(reports, 'status')} colorClass="bar-fill--slate" />
        </div>
      </div>
    </section>
  );
}
