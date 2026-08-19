import HallBtn from "../halls/HallBtn";
import InputTickets from "./InputTickets";

export default function DailyCode({
    code = "",
    onGenerateCode,
}){
    return(
        <div className="daily-code gate-code-card">

<div className="daily-title">
    <h1>Daily Gate Setting</h1>

</div>
<div className="daily-input">
    <InputTickets
    label="Daily authentication code"
    type="text"
    placeholder="***************"
    value={code}
    readOnly
    ></InputTickets>

    <HallBtn className="ticket-btn gate-code-btn" onClick={onGenerateCode}>
      Update
    </HallBtn>
   
</div>
        </div>
    )
}
