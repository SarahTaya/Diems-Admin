import { httpClient } from "../http/Client";

export async function getBackupFilesApi() {
  const response = await httpClient.get("admin/database/backup/files");
  return response.data;
}

export async function createDatabaseBackupApi() {
  const response = await httpClient.post("admin/database/backup");
  return response.data;
}

export async function getBackupDownloadUrlApi(fileName) {
  const formData = new FormData();
  formData.append("file_name", fileName);

  const response = await httpClient.post(
    "admin/database/backup/download",
    formData
  );
  return response.data;
}

export async function restoreDatabaseBackupApi(fileName) {
  const formData = new FormData();
  formData.append("file_name", fileName);

  const response = await httpClient.post(
    "admin/database/backup/restore",
    formData
  );
  return response.data;
}
