import HallBtn from "../../../component/dash/halls/HallBtn";
import "../contentstyle/form.css";

export default function CommunicationForm({
  title,
  icon,
  value,
  onChange,
  placeholder,
  onSave,
  onCancel,
}) {
  return (
    <div className="communication-modal-overlay" onClick={onCancel}>
      <div
        className="communication-form"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="form-close-btn" onClick={onCancel}>
          ×
        </button>

        <h3>Communications Information</h3>

        <label>{title}</label>

        <div className="communication-input">
         
            <div className="communication-icon-box">
    <img src={icon} alt="communication icon" />
  </div>
          

          <input
            value={value}
            onChange={onChange}
            placeholder={placeholder}
          />
        </div>

        <div className="communication-actions">
          <HallBtn onClick={onSave}>Save</HallBtn>

          {/* <button className="communication-cancel-btn" onClick={onCancel}>
            Cancel
          </button> */}
        </div>
      </div>
    </div>
  );
}