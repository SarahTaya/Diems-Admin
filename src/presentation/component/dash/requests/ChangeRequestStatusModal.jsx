import { useEffect, useState } from "react";

export default function ChangeRequestStatusModal({
  request,
  statusOptions,
  showAdminNotes = true,
  submitting,
  onClose,
  onSubmit,
}) {
  const [status, setStatus] = useState("");
  const [adminNotes, setAdminNotes] = useState("");

  useEffect(() => {
    const currentStatus = request?.status?.toLowerCase();
    setStatus(
      statusOptions.includes(currentStatus)
        ? currentStatus
        : statusOptions[0] || ""
    );
    setAdminNotes("");
  }, [request, statusOptions]);

  if (!request) return null;

  function handleSubmit(event) {
    event.preventDefault();
    if (!status) return;
    onSubmit(status, adminNotes.trim());
  }

  return (
    <div className="request-status-modal-overlay" onMouseDown={onClose}>
      <form
        className="request-status-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-status-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
        onSubmit={handleSubmit}
      >
        <div className="request-status-modal-header">
          <div>
            <h2 id="request-status-modal-title">Change Request Status</h2>
            <p>{request.name}</p>
          </div>
          <button type="button" aria-label="Close" onClick={onClose} disabled={submitting}>
            ×
          </button>
        </div>

        <label htmlFor="request-status">Status</label>
        <select
          id="request-status"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          disabled={submitting}
          required
        >
          {statusOptions.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>

        {showAdminNotes && (
          <>
            <label htmlFor="admin-notes">Admin note</label>
            <textarea
              id="admin-notes"
              value={adminNotes}
              onChange={(event) => setAdminNotes(event.target.value)}
              placeholder="Add a note about this status change..."
              rows="4"
              disabled={submitting}
            />
          </>
        )}

        <div className="request-status-modal-actions">
          <button type="button" className="cancel-btn" onClick={onClose} disabled={submitting}>
            Cancel
          </button>
          <button type="submit" className="save-btn" disabled={submitting || !status}>
            {submitting ? "Saving..." : "Save Change"}
          </button>
        </div>
      </form>
    </div>
  );
}
