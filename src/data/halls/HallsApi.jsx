import { httpClient } from "../http/Client";

export async function getHallsApi() {
  const res = await httpClient.get("admin/halls");
  return res.data;
}

export async function getHallDetailsApi(id) {
  const res = await httpClient.get(`admin/halls/${id}`);
  return res.data;
}

export async function getSectorsApi() {
  const res = await httpClient.get("admin/sectors");
  return res.data;
}

export async function addHallApi({
  name,
  description,
  floor,
  total_area_sqm,
}) {
  const res = await httpClient.post("admin/halls/add", {
    name,
    description,
    floor,
    total_area_sqm,
  });
  return res.data;
}

export async function updateHallApi({
  id,
  name,
  description,
  floor,
  total_area_sqm,
}) {
  const res = await httpClient.post("admin/halls/update", {
    id,
    name,
    description,
    floor,
    total_area_sqm,
  });
  return res.data;
}

export async function deleteHallApi(id) {
  const res = await httpClient.get(`admin/halls/delete/${id}`);
  return res.data;
}

export async function assignSectorToHallApi({ hall_id, sector_id }) {
  const res = await httpClient.post("admin/halls/assignSector", {
    hall_id,
    sector_id,
  });
  return res.data;
}

export async function detachSectorFromHallApi({ hall_id, sector_id }) {
  const res = await httpClient.post("admin/halls/detach-sector", {
    hall_id,
    sector_id,
  });
  return res.data;
}

export async function createBoothApi({
  hall_id,
  sector_id,
  booth_number,
  booth_type,
  equipment_type,
  size_sqm,
}) {
  const res = await httpClient.post("admin/halls/createBooth", {
    hall_id,
    sector_id,
    booth_number,
    booth_type,
    equipment_type,
    size_sqm,
  });
  return res.data;
}

export async function deleteBoothApi(id) {
  const res = await httpClient.get(`admin/halls/booth/${id}`);
  return res.data;
}

export async function autoAssignBoothsApi() {
  const res = await httpClient.get("admin/halls/auto-assign");
  return res.data;
}
