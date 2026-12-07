import { useEffect, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { ReportView } from './components/ReportView';
import { TrackView } from './components/TrackView';
import { AdminView } from './components/AdminView';
import { AnalyticsView } from './components/AnalyticsView';
import { ConfirmDialog, useToasts } from './components/ui';
import { buildReport, } from './demoData';
import { generateIssueId, useReports } from './useReports';
import type { ReportFormValues, Status } from './types';

type ViewName = 'dashboard' | 'report' | 'track' | 'admin' | 'analytics';

const NAV_ITEMS: { name: ViewName; label: string }[] = [
  { name: 'dashboard', label: 'Dashboard' },
  { name: 'report', label: 'Report Issue' },
  { name: 'track', label: 'Track Issue' },
  { name: 'admin', label: 'Admin' },
  { name: 'analytics', label: 'Analytics' },
];

export default function App() {
  const { reports, addReport, updateStatus, resetDemoData } = useReports();
  const { showToast, toastStack } = useToasts();
  const [activeView, setActiveView] = useState<ViewName>('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmingReset, setConfirmingReset] = useState(false);

  // Update the page hash so views are linkable/back-button friendly.
  useEffect(() => {
    window.history.replaceState(null, '', '#' + activeView);
  }, [activeView]);

  function navigate(view: ViewName) {
    setActiveView(view);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }

  function handleSubmitReport(values: ReportFormValues) {
    const report = buildReport(
      generateIssueId(reports),
      values,
      'Pending',
      new Date().toISOString(),
    );
    addReport(report);
    showToast(`Report submitted! Your Issue ID is ${report.id}`, 'success');
    return report;
  }

  function handleUpdateStatus(id: string, status: Status) {
    updateStatus(id, status);
    showToast(`Issue ${id} marked as ${status}.`, 'success');
  }

  function handleResetDemo() {
    resetDemoData();
    setConfirmingReset(false);
    showToast('Demo data has been reset.', 'success');
  }

  return (
    <>
      {/* ---------- Top navigation ---------- */}
      <header className="topbar">
        <div className="topbar__inner">
          <a
            href="#dashboard"
            className="brand"
            onClick={(e) => { e.preventDefault(); navigate('dashboard'); }}
          >
            <span className="brand__logo" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </span>
            <span className="brand__text">Campus<span className="brand__accent">Fix</span></span>
          </a>

          <nav className="nav" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={'#' + item.name}
                className={`nav__link ${activeView === item.name ? 'is-active' : ''}`}
                onClick={(e) => { e.preventDefault(); navigate(item.name); }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            className="btn btn--ghost nav__toggle"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.name}
                href={'#' + item.name}
                className={`mobile-menu__link ${activeView === item.name ? 'is-active' : ''}`}
                onClick={(e) => { e.preventDefault(); navigate(item.name); }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* ---------- Views ---------- */}
      <main className="page">
        {activeView === 'dashboard' && (
          <DashboardView reports={reports} onResetDemo={() => setConfirmingReset(true)} />
        )}
        {activeView === 'report' && <ReportView onSubmit={handleSubmitReport} />}
        {activeView === 'track' && <TrackView reports={reports} />}
        {activeView === 'admin' && <AdminView reports={reports} onUpdateStatus={handleUpdateStatus} />}
        {activeView === 'analytics' && <AnalyticsView reports={reports} />}
      </main>

      <footer className="footer">
        <span>CampusFix · Smart Campus Issue Management · Hackathon 2025</span>
      </footer>

      {confirmingReset && (
        <ConfirmDialog
          title="Reset demo data"
          message="This replaces every current report with the original 8 sample reports. Continue?"
          confirmLabel="Reset"
          onConfirm={handleResetDemo}
          onCancel={() => setConfirmingReset(false)}
        />
      )}

      {toastStack}
    </>
  );
}
