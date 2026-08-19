import {
  FiAlertTriangle,
  FiRefreshCw,
  FiRotateCcw,
  FiX,
} from "react-icons/fi";

export default function RestoreBackupModal({
  backup,
  loading,
  onCancel,
  onConfirm,
}) {
  if (!backup) return null;

  return (
    <div className="backup-modal-overlay" onMouseDown={onCancel}>
      <section
        className="backup-restore-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="restore-backup-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header>
          <span className="backup-warning-icon"><FiAlertTriangle /></span>
          <button
            type="button"
            className="backup-modal-close"
            onClick={onCancel}
            disabled={loading}
            aria-label="Close"
          >
            <FiX />
          </button>
        </header>

        <h2 id="restore-backup-title">Restore database backup?</h2>
        <p>
          The current database will be replaced with the data stored in this
          backup. This operation may take some time.
        </p>

        <div className="backup-selected-file">
          <small>Selected backup</small>
          <strong>{backup.fileName}</strong>
          <span>{backup.lastModified} · {backup.size}</span>
        </div>

        <div className="backup-modal-actions">
          <button type="button" onClick={onCancel} disabled={loading}>
            Cancel
          </button>
          <button
            type="button"
            className="confirm-restore-btn"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? <FiRefreshCw className="backup-spin" /> : <FiRotateCcw />}
            {loading ? "Restoring database..." : "Yes, restore backup"}
          </button>
        </div>
      </section>
    </div>
  );
}
