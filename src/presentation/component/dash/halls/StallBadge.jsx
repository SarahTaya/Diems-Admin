export default function StallBadge({ number, size, type, bgColor, onDelete }) {
  return (
    <div className="stall-badge" style={{ backgroundColor: bgColor }}>
      <button
        type="button"
        className="stall-delete-btn"
        onClick={onDelete}
        aria-label="Delete booth"
      >
        x
      </button>

      <div>
        <span className="stall-name">{number}</span>
      </div>
      <div>
        <span className="stall-character">{size} m²</span>
      </div>
      <div>
        <span className="stall-type">{type}</span>
      </div>
    </div>
  );
}
