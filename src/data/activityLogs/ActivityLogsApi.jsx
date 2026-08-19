import { httpClient } from "../http/Client";

export async function getActivityLogsApi(filters = {}) {
  const formData = new FormData();

  Object.entries(filters).forEach(([key, value]) => {
    if (value) formData.append(key, value);
  });

  const response = await httpClient.post("admin/activity-logs", formData);
  return response.data;
}

export async function getActivityLogDetailsApi(id) {
  const response = await httpClient.get(`admin/activity-logs/${id}`);
  return response.data;
}
