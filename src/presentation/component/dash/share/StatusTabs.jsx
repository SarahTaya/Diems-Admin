import "../../../styles/request.css";

export default function StatusTabs({ items, activeItem, onChange, label }) {
  return (
    <div className="filter-item">
      {label && <label>{label}</label>}

      <div className="status-tabs">
        {items.map((item) => (
          <button
            key={item.value}
            type="button"
            className={
              activeItem === item.value ? "status-tab active" : "status-tab"
            }
            onClick={() => onChange(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}