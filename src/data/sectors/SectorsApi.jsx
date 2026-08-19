import { httpClient } from "../http/Client";

export async function getSectorsApi() {
  const res = await httpClient.get("company/sectors");
  return res.data;
}

export async function addSectorApi(name) {
  const res = await httpClient.post("admin/sectors/add", { name });
  return res.data;
}

export async function deleteSectorApi(id) {
  const res = await httpClient.get(`admin/sectors/${id}`);
  return res.data;
}
