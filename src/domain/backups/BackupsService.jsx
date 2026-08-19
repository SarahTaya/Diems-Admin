import {
  createDatabaseBackupApi,
  getBackupDownloadUrlApi,
  getBackupFilesApi,
  restoreDatabaseBackupApi,
} from "../../data/backups/BackupsApi";

function mapBackupFile(file, index) {
  return {
    id: file.file_path || `${file.file_name}-${index}`,
    fileName: file.file_name || "Unnamed backup",
    filePath: file.file_path || "—",
    size: file.size || "—",
    sizeBytes: Number(file.size_bytes) || 0,
    lastModified: file.last_modified || "—",
  };
}

export async function getBackupFiles() {
  const response = await getBackupFilesApi();
  const files = response?.data || [];
  return Array.isArray(files) ? files.map(mapBackupFile) : [];
}

export async function createDatabaseBackup() {
  return createDatabaseBackupApi();
}

export async function getBackupDownloadUrl(fileName) {
  const response = await getBackupDownloadUrlApi(fileName);
  return {
    message: response?.message,
    downloadUrl: response?.download_url || "",
  };
}

export async function restoreDatabaseBackup(fileName) {
  return restoreDatabaseBackupApi(fileName);
}
