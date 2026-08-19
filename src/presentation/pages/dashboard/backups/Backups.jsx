import { useEffect, useState } from "react";
import { FiDatabase, FiFileText, FiFolder } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Cookies from "universal-cookie";
import { showErrorToast, showSuccessToast } from "../../../../config/toastService";
import {
  createDatabaseBackup,
  getBackupDownloadUrl,
  getBackupFiles,
  restoreDatabaseBackup,
} from "../../../../domain/backups/BackupsService";
import {
  CreateBackupButton,
  DownloadBackupButton,
  RestoreBackupButton,
} from "../../../component/dash/backups/BackupActions";
import RestoreBackupModal from "../../../component/dash/backups/RestoreBackupModal";
import DataTable from "../../../component/dash/share/DataTable";
import DashboardSectionLayout from "../../../component/dash/templates/RequestSection";
import "../../../styles/backups.css";

export default function Backups() {
  const navigate = useNavigate();
  const [backups, setBackups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [downloadingFile, setDownloadingFile] = useState("");
  const [restoreTarget, setRestoreTarget] = useState(null);
  const [restoring, setRestoring] = useState(false);

  async function loadBackups() {
    try {
      setLoading(true);
      setBackups(await getBackupFiles());
    } catch (error) {
      showErrorToast(error.response?.data?.message || "Failed to fetch backup files");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBackups();
  }, []);

  async function handleCreateBackup() {
    try {
      setCreating(true);
      const response = await createDatabaseBackup();
      showSuccessToast(response?.message || "Database backup created successfully");
      await loadBackups();
    } catch (error) {
      showErrorToast(error.response?.data?.message || "Failed to create database backup");
    } finally {
      setCreating(false);
    }
  }

  async function handleDownload(backup) {
    try {
      setDownloadingFile(backup.fileName);
      const result = await getBackupDownloadUrl(backup.fileName);

      if (!result.downloadUrl) {
        throw new Error("Download URL was not returned");
      }

      const downloadLink = document.createElement("a");
      downloadLink.href = result.downloadUrl;
      downloadLink.download = backup.fileName;
      downloadLink.rel = "noopener";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      showSuccessToast(result.message || "Backup download started");
    } catch (error) {
      showErrorToast(error.response?.data?.message || error.message || "Failed to download backup");
    } finally {
      setDownloadingFile("");
    }
  }

  async function handleRestore() {
    if (!restoreTarget) return;

    try {
      setRestoring(true);
      const response = await restoreDatabaseBackup(restoreTarget.fileName);
      showSuccessToast(response?.message || "Database restored successfully");
      setRestoreTarget(null);
      const cookies = new Cookies();
      cookies.remove("token", { path: "/" });
      navigate("/", { replace: true });
    } catch (error) {
      showErrorToast(error.response?.data?.message || "Failed to restore database backup");
    } finally {
      setRestoring(false);
    }
  }

  const columns = [
    {
      key: "fileName",
      title: "File name",
      className: "backup-name-column",
      render: (row) => (
        <div className="backup-file-name">
          <span><FiFileText /></span>
          <div>
            <strong>{row.fileName}</strong>
            <small>SQL database backup</small>
          </div>
        </div>
      ),
    },
    {
      key: "size",
      title: "Size",
      render: (row) => <span className="backup-size-badge">{row.size}</span>,
    },
    {
      key: "lastModified",
      title: "Last modified",
      render: (row) => (
        <div className="backup-modified">
          <FiDatabase />
          <span>{row.lastModified}</span>
        </div>
      ),
    },
    {
      key: "filePath",
      title: "Storage path",
      className: "backup-path-column",
      render: (row) => (
        <div className="backup-path"><FiFolder /><span>{row.filePath}</span></div>
      ),
    },
    {
      key: "actions",
      title: "Action",
      render: (row) => (
        <div className="backup-row-actions">
          <DownloadBackupButton
            loading={downloadingFile === row.fileName}
            onClick={() => handleDownload(row)}
          />
          <RestoreBackupButton
            loading={restoring && restoreTarget?.fileName === row.fileName}
            onClick={() => setRestoreTarget(row)}
          />
        </div>
      ),
    },
  ];

  return (
    <DashboardSectionLayout title="Database Backup" className="backups-body">
      <section className="backup-list-section">
        <header>
          <div>
            <h2>Backup files</h2>
            <p>Available database backup files stored on the server.</p>
          </div>
          <div className="backup-list-actions">
            <span>{backups.length} files</span>
            <CreateBackupButton
              loading={creating}
              onClick={handleCreateBackup}
            />
          </div>
        </header>

        <DataTable columns={columns} data={backups} loading={loading} />
      </section>
      <RestoreBackupModal
        backup={restoreTarget}
        loading={restoring}
        onCancel={() => !restoring && setRestoreTarget(null)}
        onConfirm={handleRestore}
      />
    </DashboardSectionLayout>
  );
}
