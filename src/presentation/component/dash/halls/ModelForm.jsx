

import "../../../styles/halls.css";
import { MdOutlineDriveFileRenameOutline } from "react-icons/md";
import { PiResize } from "react-icons/pi";
import {
  MdOutlineCategory,
  MdOutlineDescription,
  MdOutlineGridView,
  MdOutlineLayers,
  MdOutlineMeetingRoom,
  MdOutlineNumbers,
} from "react-icons/md";

export default function ModelForm({
  data,
  setData,
  mode = "hall",
  halls = [],
  sectors = [],
}) {
  const handleChange = (field, value) => {
    setData({
      ...data,
      [field]: value,
    });
  };

  if (mode === "sector") {
    return (
      <div className="model-form">
        <div className="field">
          <label>Hall</label>
          <div className="input-with-icon">
            <MdOutlineMeetingRoom className="icc" />
            <select
              value={data.hall_id || ""}
              onChange={(e) => handleChange("hall_id", e.target.value)}
            >
              <option value="">Select hall</option>
              {halls.map((hall) => (
                <option key={hall.id} value={hall.id}>
                  {hall.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field">
          <label>Sector</label>
          <div className="input-with-icon">
            <MdOutlineGridView className="icc" />
            <select
              value={data.sector_id || ""}
              onChange={(e) => handleChange("sector_id", e.target.value)}
            >
              <option value="">Select sector</option>
              {sectors.map((sector) => (
                <option key={sector.id} value={sector.id}>
                  {sector.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    );
  }

  if (mode === "booth") {
    return (
      <div className="model-form">
        <div className="space-filde">
          <div className="field">
            <label>Booth number</label>
            <div className="input-with-icon">
              <MdOutlineNumbers className="icc" />
              <input
                type="text"
                placeholder="B-20"
                value={data.booth_number || ""}
                onChange={(e) => handleChange("booth_number", e.target.value)}
              />
            </div>
          </div>

          <div className="field">
            <label>Size</label>
            <div className="input-with-icon">
              <PiResize className="icc" />
              <input
                type="text"
                placeholder="20"
                value={data.size_sqm || ""}
                onChange={(e) => handleChange("size_sqm", e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="field">
          <label>Booth type</label>
          <div className="input-with-icon">
            <MdOutlineCategory className="icc" />
            <select
              value={data.booth_type || ""}
              onChange={(e) => handleChange("booth_type", e.target.value)}
            >
              <option value="">Select booth type</option>
              <option value="sales">sales</option>
              <option value="display">display</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label>Equipment type</label>
          <div className="input-with-icon">
            <MdOutlineGridView className="icc" />
            <select
              value={data.equipment_type || ""}
              onChange={(e) => handleChange("equipment_type", e.target.value)}
            >
              <option value="">Select equipment type</option>
              <option value="Equipped Booth">Equipped Booth</option>
              <option value="Not Equipped Booth">Not Equipped Booth</option>
              <option value="Row Space Only">Row Space Only</option>
              <option value="Kiosk AB">Kiosk AB</option>
              <option value="Kiosk CD">Kiosk CD</option>
            </select>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="model-form">
      <div className="field">
        <label>Name</label>
        <div className="input-with-icon">
          <MdOutlineDriveFileRenameOutline className="icc" />
          <input
            type="text"
            placeholder="Name"
            value={data.name || ""}
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </div>
      </div>

      <div className="space-filde">
        <div className="field">
          <label>Space</label>
          <div className="input-with-icon">
            <PiResize className="icc" />
            <input
              type="text"
              placeholder="Area"
              value={data.area || ""}
              onChange={(e) => handleChange("area", e.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label>Floor</label>
          <div className="input-with-icon">
            <MdOutlineLayers className="icc" />
            <input
              type="text"
              placeholder="Floor"
              value={data.floor || ""}
              onChange={(e) => handleChange("floor", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="field">
        <label>Description</label>
        <div className="input-with-icon textarea-box">
          <MdOutlineDescription className="icc textarea-icon" />
          <textarea
            placeholder="Description"
            value={data.description || ""}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
