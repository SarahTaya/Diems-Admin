import { httpClient } from "../http/Client";

export async function getNotificationsApi(params = {}) {
  const response = await httpClient.get("admin/notifications", { params });
  return response.data;
}

export async function markNotificationAsReadApi(id) {
  const response = await httpClient.get(`admin/notifications/${id}/read`);
  return response.data;
}

export async function deleteNotificationApi(id) {
  const response = await httpClient.delete(`admin/notifications/${id}/delete`);
  return response.data;
}
