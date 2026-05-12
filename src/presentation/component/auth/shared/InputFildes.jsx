import '../../../styles/Auth.css';

export default function InputFildes({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  icon,
}) {
  return (
    <div className="filde">
      {label && <label htmlFor={id}>{label}</label>}

      <div className="input-box">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />

        {icon && <span className="auth-input-icon">{icon}</span>}
      </div>
    </div>
  );
}