export default function BoothAssignmentModal({
  booths = [],
  loading = false,
  assigning = false,
  selectedBoothId = null,
  onSelect,
  onClose,
  onAssign,
}) {
  return (
    <div className="booth-modal-overlay" onClick={onClose}>
      <div
        className="booth-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booth-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="booth-modal-header">
          <h2 id="booth-modal-title">Assign Booth</h2>
          <button type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="booth-options">
          {loading ? (
            <div className="booth-modal-state">Loading suitable booths...</div>
          ) : booths.length > 0 ? (
            booths.map((booth) => (
              <button
                type="button"
                key={booth.id}
                className={`booth-option ${
                  selectedBoothId === booth.id ? "selected" : ""
                }`}
                onClick={() => onSelect(booth.id)}
              >
                <strong>{booth.name}</strong>
                <span>{booth.area} m²</span>
              </button>
            ))
          ) : (
            <div className="booth-modal-state">No suitable booths found</div>
          )}
        </div>

        <div className="booth-modal-actions">
          <button type="button" className="booth-cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="booth-assign-btn"
            disabled={!selectedBoothId || loading || assigning}
            onClick={onAssign}
          >
            {assigning ? "Assigning..." : "Assign Booth"}
          </button>
        </div>
      </div>
    </div>
  );
}
