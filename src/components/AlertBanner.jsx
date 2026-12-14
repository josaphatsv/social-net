export default function AlertBanner({ type = 'info', message, onClose }) {
  if (!message) {
    return null;
  }

  return (
    <div className={`alert-banner alert-${type}`} role="status" aria-live="polite">
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="alert-close"
          onClick={onClose}
          aria-label="Cerrar mensaje"
        >
          ×
        </button>
      )}
    </div>
  );
}
