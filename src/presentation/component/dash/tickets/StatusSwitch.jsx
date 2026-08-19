export default function StatusSwitch({
  checked = false,
  onChange,
}) {
  return (
    <button
      type="button"
      className={`status-switch ${checked ? "active" : "inactive"}`}
      onClick={() => onChange?.(!checked)}
      aria-pressed={checked}
    >
      <div className="switch-circle"></div>
    </button>
  );
}
