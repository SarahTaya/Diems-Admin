import HallBtn from "../halls/HallBtn";
import InputTickets from "./InputTickets";
export default function Addticket({
  mode = "add",
  ticket,
  onTicketChange,
  onSave,
  onCancelEdit,
}){
    const isEdit= mode==="edit";
    const handleChange = (field, value) => {
      onTicketChange?.({
        ...ticket,
        [field]: value,
      });
    };

    return(
        <div className="daily-code add-ticket-card">
            <div className="daily-title">
    <h1>{ isEdit ?"Edit Ticket" :"Add Ticket"}</h1>

</div>


<InputTickets
label="Name"
type="text"
placeholder="Enter ticket name"
value={ticket?.ticketType || ""}
onChange={(e) => handleChange("ticketType", e.target.value)}
>
</InputTickets>

<div className="ticket-inline-fields">
<InputTickets
label="Price"
type="number"
placeholder="Enter price"
value={ticket?.price || ""}
onChange={(e) => handleChange("price", e.target.value)}
>
</InputTickets>

<InputTickets
label="Persons count"
type="number"
placeholder="Enter persons count"
value={ticket?.personsCount || ""}
onChange={(e) => handleChange("personsCount", e.target.value)}
>
</InputTickets>
</div>

<InputTickets
label="Description"
type="textarea"
placeholder="Enter ticket description"
value={ticket?.description || ""}
onChange={(e) => handleChange("description", e.target.value)}
>
</InputTickets>

 <div className="ticket-form-actions">
        <HallBtn type="button" className="ticket-btn" onClick={onSave}>
          {isEdit ? "Update" : "Save"}
        </HallBtn>

        {isEdit && (
          <button className="cancel-edit-btn" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>

        </div>
    )
}
