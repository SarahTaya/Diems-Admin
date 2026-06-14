import '../contentstyle/inputs.css'
export default function ContentSelect({ label, value, onChange, options=[], width, className = "", }) {
  return (
    <div className={`content-field ${className}`} style={{ width }}>
      {label && <label>{label}</label>}

      <select value={value} onChange={onChange} className="content-select">
{options.map((option)=>(
    <option key={option.value} value={option.value}>
        {option.label}
    </option>
))}
      </select>
    </div>
  );
}