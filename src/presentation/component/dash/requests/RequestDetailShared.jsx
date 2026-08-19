export function DetailField({ label, value, className = "" }) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  return (
    <div className={`detail-field ${className}`}>
      <span>{label}</span>
      <strong>{String(value)}</strong>
    </div>
  );
}

export function StatusRibbon({ value, className = "" }) {
  if (!value) return null;

  return <div className={`detail-ribbon ${className}`}>{value}</div>;
}
