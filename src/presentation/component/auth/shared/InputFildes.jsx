import '../../../styles/Auth.css';

export default function InputFildes({
  label,
  id,
  type = "text",
  placeholder,
  value,
  onChange,
  icon,
  autoComplete,
  onIconClick,
  iconLabel,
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
          autoComplete={autoComplete}
        />

        {icon && (onIconClick ? (
          <button type="button" className="auth-input-icon auth-input-icon-button"
            onClick={onIconClick} aria-label={iconLabel} title={iconLabel}>
            {icon}
          </button>
        ) : <span className="auth-input-icon">{icon}</span>)}
      </div>
    </div>
  );
}
