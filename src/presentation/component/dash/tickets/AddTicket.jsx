import HallBtn from "../halls/HallBtn";
import InputTickets from "./InputTickets";
export default function Addticket({mode="add",ticket,onCancelEdit}){
    const isEdit= mode==="edit";
    return(
        <div className="daily-code">
            <div className="daily-title">
    <h1>{ isEdit ?"Edit Ticket" :"Add Ticket"}</h1>

</div>


<InputTickets
label="Name"
type="text"
placeholder="ddddddd"
value={ticket?.ticketType || ""}
>
</InputTickets>

<InputTickets
label="Price"
type="text"
placeholder="ddddddd"
value={ticket?.price || ""}
>
</InputTickets>

<InputTickets
label="descreption"
type="textarea"
placeholder="ddddddd"
value={ticket?.description || ""}
>
</InputTickets>

 <div className="ticket-form-actions">
        <HallBtn className="ticket-btn">{isEdit ? "Update" : "Save"}</HallBtn>

        {isEdit && (
          <button className="cancel-edit-btn" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>

        </div>
    )
}