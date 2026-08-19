import { FiDownload, FiPlus, FiRefreshCw, FiRotateCcw } from "react-icons/fi";

export function CreateBackupButton({ loading, onClick }) {
  return (
    <button
      type="button"
      className="backup-create-btn"
      onClick={onClick}
      disabled={loading}
    >
      {loading ? <FiRefreshCw className="backup-spin" /> : <FiPlus />}
      {loading ? "Creating backup..." : "Create Backup"}
    </button>
  );
}

export function DownloadBackupButton({ loading, onClick }) {
  return (
    <button
      type="button"
      className="backup-download-btn"
      onClick={onClick}
      disabled={loading}
    >
      {loading ? <FiRefreshCw className="backup-spin" /> : <FiDownload />}
      {loading ? "Preparing..." : "Download"}
    </button>
  );
}

export function RestoreBackupButton({ loading, onClick }) {
  return (
    <button
      type="button"
      className="backup-restore-btn"
      onClick={onClick}
      disabled={loading}
    >
      {loading ? <FiRefreshCw className="backup-spin" /> : <FiRotateCcw />}
      {loading ? "Restoring..." : "Restore"}
    </button>
  );
}
