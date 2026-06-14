import HallBtn from "../halls/HallBtn";
import InputTickets from "./InputTickets";

export default function DailyCode({}){
    return(
        <div className="daily-code">

<div className="daily-title">
    <h1>Daily Gate Setting</h1>

</div>
<div className="daily-input">
    <InputTickets
    label="daily authentication code"
    type="text"
    placeholder="***************"
    ></InputTickets>

<div className="updatecode-box">
 <InputTickets
    label="update portal code "
    type="text"
     className="description-input"
    ></InputTickets>
    <HallBtn className="ticket-btn">Save</HallBtn>
</div>
   
</div>
        </div>
    )
}