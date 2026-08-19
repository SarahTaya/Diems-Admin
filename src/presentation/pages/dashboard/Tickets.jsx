import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import '../../styles/ticket.css'
import '../../styles/event.css'
import AuthButton from "../../component/auth/shared/AuthButton";
import DataTable from "../../component/dash/share/DataTable";
import HallBtn from "../../component/dash/halls/HallBtn";
import HallAction from "../../component/dash/halls/HallAction";
import ModelHalls from "../../component/dash/halls/ModelHalls";
import DailyCode from "../../component/dash/tickets/DailyCode";
import Addticket from "../../component/dash/tickets/AddTicket";
import TicketForm from "../../component/dash/tickets/TicketForm";
import { useEffect, useState } from "react";
import StatusSwitch from "../../component/dash/tickets/StatusSwitch";
import TicketsCards from "../../component/dash/tickets/TicketsTopCards";
import {
  addTicketType,
  changeTicketStatus,
  deleteTicketType,
  generateGateCode,
  getTicketMetrics,
  getTicketTypes,
  updateTicketType,
} from "../../../domain/tickets/TicketsService";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../config/toastService";
export default function Tickets(){
  const [editingTicket,setEditingTicket]=useState(null);
  const [ticketsData, setTicketsData] = useState([]);
  const [ticketsLoading, setTicketsLoading] = useState(true);
  const [gateCode, setGateCode] = useState("");
  const [ticketMetrics, setTicketMetrics] = useState({
    totalRevenue: 0,
    dailySales: 0,
    ticketTypeSales: [],
  });
  const [addTicketFormData, setAddTicketFormData] = useState({
    ticketType: "",
    price: "",
    personsCount: "",
    description: "",
  });
  const [ticketFormData, setTicketFormData] = useState({
    id: "",
    ticketType: "",
    price: "",
    personsCount: "",
    description: "",
  });

  const getTicketErrorMessage = (err, fallback) => {
    const errors = err.response?.data?.errors;

    if (Array.isArray(errors)) {
      const firstError = errors.flat(Infinity)[0];

      if (typeof firstError === "string") {
        return firstError;
      }

      if (firstError?.message) {
        return firstError.message;
      }
    }

    if (errors && typeof errors === "object") {
      const firstError = Object.values(errors).flat(Infinity)[0];

      if (typeof firstError === "string") {
        return firstError;
      }

      if (firstError?.message) {
        return firstError.message;
      }
    }

    return err.response?.data?.message || fallback;
  };

  useEffect(() => {
    async function fetchTicketMetrics() {
      try {
        const metrics = await getTicketMetrics();
        setTicketMetrics(metrics);
      } catch (err) {
        showErrorToast(
          err.response?.data?.message || "Failed to fetch ticket metrics"
        );
      }
    }

    fetchTicketMetrics();
  }, []);

  useEffect(() => {
    async function fetchTicketTypes() {
      try {
        const tickets = await getTicketTypes();
        setTicketsData(tickets);
      } catch (err) {
        showErrorToast(
          err.response?.data?.message || "Failed to fetch ticket types"
        );
      } finally {
        setTicketsLoading(false);
      }
    }

    fetchTicketTypes();
  }, []);

  useEffect(() => {
    async function fetchGateCode() {
      try {
        const code = await generateGateCode();
        setGateCode(code);
      } catch (err) {
        showErrorToast(getTicketErrorMessage(err, "Failed to fetch gate code"));
      }
    }

    fetchGateCode();
  }, []);

const handleGenerateGateCode = async () => {
  try {
    const code = await generateGateCode();
    setGateCode(code);
    showSuccessToast("Gate code generated successfully");
  } catch (err) {
    showErrorToast(getTicketErrorMessage(err, "Failed to generate gate code"));
  }
};

const handleAddTicket = async () => {
  if (
    !addTicketFormData.ticketType.trim() ||
    !addTicketFormData.description.trim() ||
    Number(addTicketFormData.price) <= 0 ||
    Number(addTicketFormData.personsCount) <= 0
  ) {
    showErrorToast("Fill all ticket fields with valid values");
    return;
  }

  try {
    const addedTicket = await addTicketType(addTicketFormData);
    setTicketsData((prev) => [...prev, addedTicket]);
    setAddTicketFormData({
      ticketType: "",
      price: "",
      personsCount: "",
      description: "",
    });
    showSuccessToast("Ticket added successfully");
  } catch (err) {
    showErrorToast(getTicketErrorMessage(err, "Failed to add ticket"));
  }
};

 const handleToggleStatus = async (id, value) => {
  setTicketsData((prev) =>
    prev.map((ticket) =>
      ticket.id === id ? { ...ticket, status: value } : ticket
    )
  );

  try {
    await changeTicketStatus(id);
    const tickets = await getTicketTypes();
    setTicketsData(tickets);
    showSuccessToast("Ticket status updated successfully");
  } catch (err) {
    const tickets = await getTicketTypes();
    setTicketsData(tickets);
    showErrorToast(
      getTicketErrorMessage(err, "Failed to update ticket status")
    );
  }
};

const handleDeleteTicket = async (row) => {
  const confirmed = window.confirm("Are you sure you want to delete?");

  if (!confirmed) {
    return;
  }

  try {
    await deleteTicketType(row.id);
    const tickets = await getTicketTypes();
    setTicketsData(tickets);
    showSuccessToast("Ticket deleted successfully");
  } catch (err) {
    const tickets = await getTicketTypes();
    setTicketsData(tickets);
    showErrorToast(getTicketErrorMessage(err, "Failed to delete ticket"));
  }
};

const openEditTicketModal = (row) => {
  setEditingTicket(row);
  setTicketFormData({
    id: row.id,
    ticketType: row.ticketType || "",
    price: row.price || "",
    personsCount: row.personsCount || "",
    description: row.description || "",
  });
};

const closeEditTicketModal = () => {
  setEditingTicket(null);
};

const handleUpdateTicket = async () => {
  if (
    !ticketFormData.ticketType ||
    !ticketFormData.price ||
    !ticketFormData.personsCount
  ) {
    showErrorToast("Fill ticket name, price and persons count");
    return;
  }

  try {
    const updatedTicket = await updateTicketType(ticketFormData);

    setTicketsData((prev) =>
      prev.map((ticket) =>
        ticket.id === updatedTicket.id
          ? {
              ...ticket,
              ...updatedTicket,
            }
          : ticket
      )
    );

    showSuccessToast("Ticket updated successfully");
    closeEditTicketModal();
  } catch (err) {
    showErrorToast(getTicketErrorMessage(err, "Failed to update ticket"));
  }
};

 const hallsColumns = [
     { key: "ticketType", title: "TicketType" },
     { key: "price", title: "Price" },
     { key: "personsCount", title: "Persons" },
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
           onEdit={() => openEditTicketModal(row)}
           onDelete={() => handleDeleteTicket(row)}
     />
       ),
     },
   ];
 

    return (
        <DashboardSectionLayout  className="ticket-body"
        title="Tickets"
        topCenterContent={<TicketsCards metrics={ticketMetrics} />}
        >

 <div className="halls-content-layout">
        <div className="ticket-left-section">
          <h2 >Manage Halls</h2>

          <DataTable
            columns={hallsColumns}
             data={ticketsData}
             loading={ticketsLoading}
          />

          <div className="style-btn">
            {/* <AuthButton
              className="new-style-forbtn"
onClick={() => setEditingTicket(null)}

            //   onClick={openAddHallModal}
            >
              Add new Ticket
            </AuthButton> */}

            
          </div>
        </div>

        <div className="ticket-right-section">
         <DailyCode
          code={gateCode}
          onGenerateCode={handleGenerateGateCode}
         ></DailyCode>
         <Addticket
          mode="add"
          ticket={addTicketFormData}
          onTicketChange={setAddTicketFormData}
          onSave={handleAddTicket}
          ></Addticket>
        </div>
      </div>

      {editingTicket && (
        <ModelHalls
          title="Edit Ticket"
          onClose={closeEditTicketModal}
          onSave={handleUpdateTicket}
          saveLabel="Save Changes"
        >
          <TicketForm data={ticketFormData} setData={setTicketFormData} />
        </ModelHalls>
      )}

        </DashboardSectionLayout>
    )
    
}
