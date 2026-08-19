export default function AddSlotModal({
  data,
  saving = false,
  onChange,
  onClose,
  onSave,
}) {
  return (
    <div className="slot-modal-overlay" onClick={onClose}>
      <form
        className="slot-modal"
        onSubmit={(event) => {
          event.preventDefault();
          onSave();
        }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="slot-modal-header">
          <h2>Add New Slot</h2>
          <button type="button" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <label className="slot-field">
          <span>Date</span>
          <input
            type="date"
            value={data.slot_date}
            onChange={(event) => onChange("slot_date", event.target.value)}
          />
        </label>

        <div className="slot-time-fields">
          <label className="slot-field">
            <span>Start time</span>
            <input
              type="time"
              value={data.start_time}
              onChange={(event) => onChange("start_time", event.target.value)}
            />
          </label>

          <label className="slot-field">
            <span>End time</span>
            <input
              type="time"
              value={data.end_time}
              onChange={(event) => onChange("end_time", event.target.value)}
            />
          </label>
        </div>

        <div className="slot-modal-actions">
          <button type="button" className="slot-cancel-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="slot-save-btn" disabled={saving}>
            {saving ? "Saving..." : "Add Slot"}
          </button>
        </div>
      </form>
    </div>
  );
}
