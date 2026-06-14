import '../contentstyle/inputs.css'

export default function ContentTextarea({
  label,
  value,
  onChange,
  placeholder,
  rows = 7,
}) {
  return (
    <div className="content-field">
      {label && <label>{label}</label>}

      <textarea
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="content-textarea"
      />
    </div>
  );
}