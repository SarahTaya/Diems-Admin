import {
  addHallApi,
  assignSectorToHallApi,
  autoAssignBoothsApi,
  createBoothApi,
  deleteBoothApi,
  deleteHallApi,
  detachSectorFromHallApi,
  getHallDetailsApi,
  getHallsApi,
  getSectorsApi,
  updateHallApi,
} from "../../data/halls/HallsApi";

function mapBooth(item) {
  return {
    id: item.id,
    number: item.booth_number || item.number,
    type: item.booth_type || item.type,
    equipmentType: item.equipment_type || item.equipmentType,
    size: item.size_sqm || item.size,
    hallId: Number(item.hall_id || item.hallId),
    sectorId: Number(item.sector_id || item.sectorId),
  };
}

function mapSector(item) {
  return {
    id: item.id,
    name: item.name || item.sector_name,
    stalls: (item.stalls || item.booths || []).map(mapBooth),
  };
}

function mapHall(item) {
  return {
    id: item.id,
    name: item.name,
    area: item.total_area_sqm,
    description: item.description,
    floor: item.floor,
    sectors: (item.sectors || []).map(mapSector),
  };
}

export async function getHalls() {
  const data = await getHallsApi();
  const items = data?.data || [];

  const details = await Promise.all(
    items.map((item) => getHallDetailsApi(item.id))
  );

  return items.map((item, index) =>
    mapHall({ ...item, ...(details[index]?.data || {}) })
  );
}

export async function getHallOptions() {
  const data = await getHallsApi();
  const items = data?.data || [];

  return items.map((item) => ({
    id: item.id,
    name: item.name,
  }));
}

export async function getHallDetails(id) {
  const data = await getHallDetailsApi(id);
  return mapHall(data?.data);
}

export async function getSectors() {
  const data = await getSectorsApi();
  const items = data?.data || [];

  return items.map(mapSector);
}

export async function addHall(hallData) {
  const data = await addHallApi({
    name: hallData.name,
    description: hallData.description,
    floor: hallData.floor,
    total_area_sqm: hallData.area,
  });

  return mapHall(data?.data);
}

export async function updateHall(hallData) {
  const data = await updateHallApi({
    id: hallData.id,
    name: hallData.name,
    description: hallData.description,
    floor: hallData.floor,
    total_area_sqm: hallData.area,
  });

  return mapHall(data?.data);
}

export async function deleteHall(id) {
  await deleteHallApi(id);
  return id;
}

export async function assignSectorToHall({ hall_id, sector_id }) {
  const data = await assignSectorToHallApi({ hall_id, sector_id });
  return data?.data || null;
}

export async function detachSectorFromHall({ hall_id, sector_id }) {
  await detachSectorFromHallApi({ hall_id, sector_id });
  return sector_id;
}

export async function createBooth(boothData) {
  const data = await createBoothApi({
    hall_id: boothData.hall_id,
    sector_id: boothData.sector_id,
    booth_number: boothData.booth_number,
    booth_type: boothData.booth_type,
    equipment_type: boothData.equipment_type,
    size_sqm: boothData.size_sqm,
  });

  return mapBooth(data?.data);
}

export async function deleteBooth(id) {
  await deleteBoothApi(id);
  return id;
}

function mapUnassignedRequest(item) {
  return {
    id: item.id,
    companyName: item.company_name,
    sector: item.sector,
    requestStatus: item.request_status,
    paymentStatus: item.payment_status,
    requestDate: item.request_date,
  };
}

export async function autoAssignBooths() {
  const response = await autoAssignBoothsApi();
  const data = response?.data || {};

  return {
    message: response?.message,
    summary: {
      successfullyAssigned: data.summary?.successfully_assigned || 0,
      failedToAssign: data.summary?.failed_to_assign || 0,
    },
    unassignedRequests: (data.unassigned_requests || []).map(
      mapUnassignedRequest
    ),
  };
}
