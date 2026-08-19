import "../../../styles/request.css";

export default function RequestActionsCell({
  row,
  onViewDetails,
  onChangeStatus,
  statusUpdating = false,
}) {
  return (
    <div className="table-actions">
      <button
        type="button"
        className="action-btn details-btn"
        onClick={() => onViewDetails(row)}
      >
        View Details
      </button>

      <button
        type="button"
        className="action-btn status-btn"
        disabled={statusUpdating}
        onClick={() => onChangeStatus(row)}
      >
        {statusUpdating ? "Updating..." : "Change Status"}
      </button>
    </div>
  );
}
