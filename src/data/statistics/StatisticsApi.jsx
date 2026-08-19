import { httpClient } from "../http/Client";

export async function getDashboardStatisticsApi() {
  const response = await httpClient.get("admin/dashboard/statistics");
  return response.data;
}
