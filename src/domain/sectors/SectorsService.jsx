import {
  addSectorApi,
  deleteSectorApi,
  getSectorsApi,
} from "../../data/sectors/SectorsApi";

function mapSector(item) {
  return {
    id: item.id,
    name: item.name,
  };
}

export async function getSectors() {
  const data = await getSectorsApi();
  const items = data?.data || [];

  return {
    items: items.map(mapSector),
    message: data?.message,
  };
}

export async function addSector(name) {
  const cleanName = name.trim();

  if (!cleanName) {
    throw new Error("Sector name is required");
  }

  const response = await addSectorApi(cleanName);
  return response?.message;
}

export async function deleteSector(id) {
  const response = await deleteSectorApi(id);
  return response?.message;
}
