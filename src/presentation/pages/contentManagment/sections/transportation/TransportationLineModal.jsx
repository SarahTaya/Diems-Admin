import { useState } from "react";
import { FiImage, FiSave, FiUpload, FiX } from "react-icons/fi";
import { lineName, timeInputValue } from "./transportationUtils";

function initialForm(line, settings) {
  return {
    id: line?.id,
    name: lineName(line?.name),
    intervalMinutes: settings.intervalMinutes,
    startTime: timeInputValue(settings.openTime),
    endTime: timeInputValue(settings.closeTime),
    googleMapsUrl: line?.google_maps_url || "",
    imageFile: null,
  };
}

export default function TransportationLineModal({ line, settings, saving, onClose, onSave }) {
  const [form, setForm] = useState(() => initialForm(line, settings));
  const isEditing = Boolean(line);

  function change(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    if (await onSave(form)) onClose();
  }

  return (
    <div className="transport-modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="transport-modal" role="dialog" aria-modal="true" aria-labelledby="transport-modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="transport-modal-header">
          <div>
            <h3 id="transport-modal-title">{isEditing ? "Edit Transportation Line" : "Add Transportation Line"}</h3>
            <p>{isEditing ? "Update the selected line information." : "Enter the new transportation line information."}</p>
          </div>
          <button type="button" className="transport-modal-close" onClick={onClose}><FiX /></button>
        </div>

        <form onSubmit={submit}>
          <label className="transport-form-field wide">
            <span>Name</span>
            <input required value={form.name} onChange={(event) => change("name", event.target.value)} />
          </label>
          <div className="transport-form-row">
            <label className="transport-form-field">
              <span>Interval (minutes)</span>
              <input type="number" min="1" required value={form.intervalMinutes} onChange={(event) => change("intervalMinutes", event.target.value)} />
            </label>
            <label className="transport-form-field">
              <span>Start Time</span>
              <input type="time" required value={form.startTime} onChange={(event) => change("startTime", event.target.value)} />
            </label>
            <label className="transport-form-field">
              <span>End Time</span>
              <input type="time" required value={form.endTime} onChange={(event) => change("endTime", event.target.value)} />
            </label>
          </div>
          <label className="transport-form-field wide">
            <span>Google Maps URL</span>
            <input type="url" required value={form.googleMapsUrl} onChange={(event) => change("googleMapsUrl", event.target.value)} />
          </label>
          <label className="transport-image-upload">
            <FiImage />
            <div>
              <strong>{form.imageFile?.name || "Choose an image"}</strong>
              <small>{isEditing ? "Leave empty to keep the current image" : "Image is required"}</small>
            </div>
            <FiUpload />
            <input required={!isEditing} type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => change("imageFile", event.target.files?.[0] || null)} />
          </label>
          <div className="transport-modal-actions">
            <button type="button" className="cancel" onClick={onClose} disabled={saving}>Cancel</button>
            <button type="submit" disabled={saving}><FiSave /> {saving ? "Saving..." : isEditing ? "Save Changes" : "Add Line"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
