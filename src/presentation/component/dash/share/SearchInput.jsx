import "../../../styles/request.css";

export default function SearchInput({
  label,
  placeholder,
  value,
  onChange,
}) {
  return (
    <div className="filter-item search-filter">
      {label && <label>{label}</label>}
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}