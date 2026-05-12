import "../../../styles/request.css";

export default function DateFilter({ label, value, onChange }) {
  return (
    <div className="filter-item">
      {label && <label>{label}</label>}

      <input
        type="date"
        className="date-filter-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}