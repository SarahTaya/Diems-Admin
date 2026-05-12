import "../../../styles/request.css";

export default function RequestActionsCell({
  row,
  onViewDetails,
  onChangeStatus,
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
        onClick={() => onChangeStatus(row)}
      >
        Change Status
      </button>
    </div>
  );
}