import {
  addTicketTypeApi,
  changeTicketStatusApi,
  deleteTicketTypeApi,
  generateGateCodeApi,
  getTicketMetricsApi,
  getTicketTypesApi,
  updateTicketTypeApi,
} from "../../data/tickets/TicketsApi";

function mapTicketType(item) {
  return {
    id: item.id,
    ticketType: item.name,
    price: item.price,
    description: item.description,
    personsCount: item.persons_count,
    status: Boolean(item.is_active),
    createdAt: item.created_at,
  };
}

export async function getTicketTypes() {
  const data = await getTicketTypesApi();
  const items = data?.data || [];

  return items.map(mapTicketType);
}

export async function getTicketMetrics() {
  const response = await getTicketMetricsApi();
  const data = response?.data || {};

  return {
    totalRevenue: Number(data.total_revenue) || 0,
    dailySales: Number(data.daily_sales) || 0,
    ticketTypeSales: (data.ticket_type_sales || []).map((item) => ({
      name: item.type_name,
      value: Number(item.percentage) || 0,
    })),
  };
}

export async function addTicketType(ticketData) {
  const response = await addTicketTypeApi({
    name: ticketData.ticketType,
    description: ticketData.description,
    price: ticketData.price,
    persons_count: ticketData.personsCount,
  });

  return mapTicketType(response?.data);
}

export async function updateTicketType(ticketData) {
  await updateTicketTypeApi({
    id: ticketData.id,
    name: ticketData.ticketType,
    description: ticketData.description,
    price: ticketData.price,
    persons_count: ticketData.personsCount,
  });

  return {
    id: ticketData.id,
    ticketType: ticketData.ticketType,
    description: ticketData.description,
    price: ticketData.price,
    personsCount: ticketData.personsCount,
  };
}

export async function deleteTicketType(id) {
  await deleteTicketTypeApi(id);
  return id;
}

export async function generateGateCode() {
  const data = await generateGateCodeApi();
  return data?.data?.code || "";
}

export async function changeTicketStatus(id) {
  await changeTicketStatusApi(id);
  return id;
}
