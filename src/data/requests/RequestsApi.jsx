import { httpClient } from "../http/Client";

export async function getCompanyRequestsApi(params = {}) {
  const res = await httpClient.get("admin/company-requests", { params });
  return res.data;
}

export async function getEventRequestsApi(params= {}) {
  const res = await httpClient.get("admin/event-requests",{params});
  return res.data;
}

export async function getCompanyRequestDetailsApi(id) {
  const res = await httpClient.get(`admin/company-requests/${id}`);
  return res.data;
}

export async function getEventRequestDetailsApi(id) {
  const res = await httpClient.get(`admin/event-requests/${id}`);
  return res.data;
}

export async function updateCompanyRequestStatusApi({ requestId, status, adminNotes }) {
  const formData = new FormData();
  formData.append("request_id", String(requestId));
  formData.append("status", status);
  formData.append("admin_notes", adminNotes || "");

  const res = await httpClient.post(
    "admin/company-requests/update-status",
    formData
  );
  return res.data;
}

export async function updateEventRequestStatusApi({
  requestId,
  status,
}) {
  const res = await httpClient.post("admin/events/update-status", {
    request_id: requestId,
    status,
  });
  return res.data;
}
