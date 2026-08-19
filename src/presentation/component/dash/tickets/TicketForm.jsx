import "../../../styles/halls.css";
import { MdOutlineDescription, MdOutlineGroup, MdOutlineLocalOffer } from "react-icons/md";
import { PiMoney } from "react-icons/pi";

export default function TicketForm({ data, setData }) {
  const handleChange = (field, value) => {
    setData({
      ...data,
      [field]: value,
    });
  };

  return (
    <div className="model-form">
      <div className="field">
        <label>Name</label>
        <div className="input-with-icon">
          <MdOutlineLocalOffer className="icc" />
          <input
            type="text"
            placeholder="Name"
            value={data.ticketType || ""}
            onChange={(e) => handleChange("ticketType", e.target.value)}
          />
        </div>
      </div>

      <div className="space-filde">
        <div className="field">
          <label>Price</label>
          <div className="input-with-icon">
            <PiMoney className="icc" />
            <input
              type="text"
              placeholder="Price"
              value={data.price || ""}
              onChange={(e) => handleChange("price", e.target.value)}
            />
          </div>
        </div>

        <div className="field">
          <label>Persons count</label>
          <div className="input-with-icon">
            <MdOutlineGroup className="icc" />
            <input
              type="number"
              min="1"
              placeholder="Persons"
              value={data.personsCount || ""}
              onChange={(e) => handleChange("personsCount", e.target.value)}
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
