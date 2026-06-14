export default function StatusSwitch({
  checked = false,
  onChange,
}) {
  return (
    <div
      className={`status-switch ${checked ? "active" : "inactive"}`}
      onClick={() => onChange?.(!checked)}
    >
      <div className="switch-circle"></div>
    </div>
  );
}