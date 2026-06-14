import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import '../../styles/ticket.css'
import '../../styles/event.css'
import AuthButton from "../../component/auth/shared/AuthButton";
import DataTable from "../../component/dash/share/DataTable";
import HallBtn from "../../component/dash/halls/HallBtn";
import HallAction from "../../component/dash/halls/HallAction";
import DailyCode from "../../component/dash/tickets/DailyCode";
import Addticket from "../../component/dash/tickets/AddTicket";
import { useState } from "react";
import StatusSwitch from "../../component/dash/tickets/StatusSwitch";
import TicketsCards from "../../component/dash/tickets/TicketsTopCards";
export default function Tickets(){
  const [editingTicket,setEditingTicket]=useState(null);

 const handleToggleStatus = (id, value) => {
  setTicketsData((prev) =>
    prev.map((ticket) =>
      ticket.id === id
        ? { ...ticket, status: value }
        : ticket
    )
  );
};

const [ticketsData, setTicketsData] = useState([
  {
    id: 1,
    ticketType: "VIP",
    price: "100$",
    description:  "Syriatel was founded in January 2000, Syria. The license with the Government was a BOT contract for 15 years.",
    status: true,
  },
  {
    id: 2,
    ticketType: "Families",
    price: "25$",
    description:  "Syriatel was founded in January 2000, Syria. The license with the Government was a BOT contract for 15 years.",
    status: false,
  },
   {
    id: 3,
    ticketType: "VIP",
    price: "100$",
    description:  "Syriatel was founded in January 2000, Syria. The license with the Government was a BOT contract for 15 years.",
    status: true,
  },
   {
    id: 4,
    ticketType: "VIP",
    price: "100$",
    description:  "Syriatel was founded in January 2000, Syria. The license with the Government was a BOT contract for 15 years.",
    status: false,
  },
   {
    id: 5,
    ticketType: "VIP",
    price: "100$",
    description:  "Syriatel was founded in January 2000, Syria. The license with the Government was a BOT contract for 15 years.",
    status: true,
  },
]);

 const hallsColumns = [
     { key: "ticketType", title: "TicketType" },
     { key: "price", title: "Price" },
     { key: "description", title: "Description" },
     { key: "status", title: "Status" , render: (row) => (
    <div className="status-cell">
      <StatusSwitch
        checked={row.status}
        onChange={(newValue) =>
          handleToggleStatus(row.id, newValue)
        }
      />
    </div>
  ),},
     {
       key: "action",
       title: "Actions",
       render: (row) => (
         <HallAction
           onEdit={() => setEditingTicket(row)}
           onDelete={() => handleDeleteHall(row)}
     />
       ),
     },
   ];
 

    return (
        <DashboardSectionLayout  className="ticket-body"
        title="Tickets"
        topCenterContent={<TicketsCards></TicketsCards>}
        >

 <div className="halls-content-layout">
        <div className="ticket-left-section">
          <h2 >Manage Halls</h2>

          <DataTable
            columns={hallsColumns}
             data={ticketsData}
            // selectedRowId={selectedHallId}
            onRowClick={(row) => setSelectedHallId(row.id)}
          />

          <div className="style-btn">
            <AuthButton
              className="new-style-forbtn"
onClick={() => setEditingTicket(null)}

            //   onClick={openAddHallModal}
            >
              Add new Ticket
            </AuthButton>

            
          </div>
        </div>

        <div className="ticket-right-section">
         <DailyCode></DailyCode>
          <Addticket
          mode={editingTicket ? "edit" : "add"}
  ticket={editingTicket}
  onCancelEdit={() => setEditingTicket(null)}
          ></Addticket>
        </div>
      </div>

        </DashboardSectionLayout>
    )
    
}