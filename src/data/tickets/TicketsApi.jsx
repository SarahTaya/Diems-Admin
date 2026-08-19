import { httpClient } from "../http/Client";

export async function getTicketTypesApi() {
  const res = await httpClient.get("admin/ticket/get-types");
  return res.data;
}

export async function getTicketMetricsApi() {
  const res = await httpClient.get("admin/ticket/metrics");
  return res.data;
}

export async function addTicketTypeApi({
  name,
  description,
  price,
  persons_count,
}) {
  const formData = new FormData();
  formData.append("name", name);
  formData.append("description", description);
  formData.append("price", price);
  formData.append("persons_count", persons_count);

  const res = await httpClient.post("admin/ticket/add-type", formData);
  return res.data;
}

export async function updateTicketTypeApi({
  id,
  name,
  description,
  price,
  persons_count,
}) {
  const res = await httpClient.post(`admin/ticket/update-type/${id}`, {
    name,
    description,
    price,
    persons_count,
  });
  return res.data;
}

export async function deleteTicketTypeApi(id) {
  const res = await httpClient.delete(`admin/ticket/delete-type/${id}`);
  return res.data;
}

export async function generateGateCodeApi() {
  const res = await httpClient.get("admin/ticket/gate-code");
  return res.data;
}

export async function changeTicketStatusApi(id) {
  const res = await httpClient.get(`admin/ticket/status-type/${id}`);
  return res.data;
}
