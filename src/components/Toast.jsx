import { CheckCircle2, Info, AlertCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toasts, dismissToast } = useApp();

  return (
    <>
      <p className="visually-hidden">Notifications</p>
      <div
        className="toast-region"
        role="region"
        aria-label="Notifications"
        aria-live="polite"
      >
        {toasts.map((toast) => {
          const Icon =
            toast.type === 'error'
              ? AlertCircle
              : toast.type === 'info'
              ? Info
              : CheckCircle2;
          return (
            <div key={toast.id} className={`toast-card toast-${toast.type || 'success'}`}>
              <Icon size={18} className="toast-icon" aria-hidden="true" />
              <div className="toast-body">
                <strong className="toast-title">{toast.title}</strong>
                {toast.message && <p className="toast-message">{toast.message}</p>}
              </div>
              <button
                type="button"
                className="toast-close"
                aria-label={`Dismiss notification: ${toast.title}`}
                onClick={() => dismissToast(toast.id)}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
