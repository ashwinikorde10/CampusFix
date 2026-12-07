import { useEffect, useState } from 'react';

/** Coloured pill for a report's priority. */
export function PriorityBadge({ priority }: { priority: string }) {
  const cls = { Low: 'low', Medium: 'medium', High: 'high', Emergency: 'emergency' }[priority] ?? 'low';
  return <span className={`badge badge--${cls}`}>{priority}</span>;
}

/** Coloured pill for a report's status. */
export function StatusBadge({ status }: { status: string }) {
  const cls = { Pending: 'pending', 'In Progress': 'inprogress', Resolved: 'resolved' }[status] ?? 'pending';
  return <span className={`badge badge--${cls}`}>{status}</span>;
}

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}

/** Floating notifications, auto-dismissed after 4 seconds. */
export function useToasts() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  function showToast(message: string, type: Toast['type'] = 'info') {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }

  const stack = (
    <div className="toast-stack" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.type}`}>
          {t.message}
        </div>
      ))}
    </div>
  );

  return { showToast, toastStack: stack };
}

/** Simple confirmation dialog (replaces window.confirm for styling control). */
export function ConfirmDialog({
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={title} onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>
        <p>{message}</p>
        <div className="modal__actions">
          <button className="btn btn--ghost" onClick={onCancel}>Cancel</button>
          <button className="btn btn--primary" onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
