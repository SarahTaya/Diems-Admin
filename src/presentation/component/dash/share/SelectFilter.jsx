import "../../../styles/request.css";

export default function SelectFilter({
  label,
  value,
  options = [],
  onChange,
}) {
  return (
    <label className="filter-item select-filter">
      {label && <span>{label}</span>}
      <select value={value} onChange={onChange}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
