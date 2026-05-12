import "../../../styles/request.css"
export default function TopSwitchTabs({ items, activeItem, onChange }) {
  return (
    <div className="top-switch-tabs">
     {items.map((item)=>(
        <button
        key={item.value}
        type="button"
        className={
            activeItem===item.value ? "switch-btn active" : "switch-btn"
        }
        onClick={()=>onChange(item.value)}
        >
{item.label}
        </button>
     ))}
    </div>
  );
}