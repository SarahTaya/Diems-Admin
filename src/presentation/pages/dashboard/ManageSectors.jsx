import { useEffect, useMemo, useRef, useState } from "react";
import { FiLayers, FiPlus, FiTrash2 } from "react-icons/fi";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../config/toastService";
import {
  addSector,
  deleteSector,
  getSectors,
} from "../../../domain/sectors/SectorsService";
import DataTable from "../../component/dash/share/DataTable";
import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import "../../styles/request.css";
import "../../styles/sectors.css";

export default function ManageSectors() {
  const [sectors, setSectors] = useState([]);
  const [sectorName, setSectorName] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const tableAreaRef = useRef(null);

  async function fetchSectors() {
    setLoading(true);
    try {
      const { items } = await getSectors();
      setSectors(items);
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || "Failed to fetch sectors"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchSectors();
  }, []);

  useEffect(() => {
    const tableWrapper = tableAreaRef.current?.querySelector(".table-wrapper");
    if (tableWrapper) {
      tableWrapper.scrollTop = 0;
    }
  }, [sectors.length]);

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setSaving(true);
      const message = await addSector(sectorName);
      setSectorName("");
      showSuccessToast(message || "Sector created successfully");
      await fetchSectors();
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || err.message || "Failed to create sector"
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(row) {
    const confirmed = window.confirm(`Delete "${row.name}" sector?`);

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(row.id);
      const message = await deleteSector(row.id);
      showSuccessToast(message || "Sector deleted successfully");
      setSectors((currentSectors) =>
        currentSectors.filter((sector) => sector.id !== row.id)
      );
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || "Failed to delete sector"
      );
    } finally {
      setDeletingId(null);
    }
  }

  const columns = useMemo(
    () => [
      { key: "id", title: "ID", className: "sector-id-column" },
      { key: "name", title: "Sector Name" },
      {
        key: "actions",
        title: "Actions",
        render: (row) => (
          <button
            type="button"
            className="sector-delete-btn"
            onClick={() => handleDelete(row)}
            disabled={deletingId === row.id}
            title="Delete sector"
          >
            <FiTrash2 />
            {deletingId === row.id ? "Deleting" : "Delete"}
          </button>
        ),
      },
    ],
    [deletingId]
  );

  return (
    <DashboardSectionLayout title="Manage Sectors">
      <div className="sectors-page">
        <div className="sectors-toolbar">
          <div className="sectors-count">
            <span className="sectors-count-icon">
              <FiLayers />
            </span>
            <div>
              <strong>{sectors.length}</strong>
              <span>Total Sectors</span>
            </div>
          </div>

          <form className="sector-form" onSubmit={handleSubmit}>
            <label htmlFor="sector-name">Sector Name</label>
            <div className="sector-form-row">
              <input
                id="sector-name"
                type="text"
                value={sectorName}
                onChange={(e) => setSectorName(e.target.value)}
                placeholder="Enter sector name"
                disabled={saving}
              />
              <button type="submit" disabled={saving}>
                <FiPlus />
                {saving ? "Adding" : "Add Sector"}
              </button>
            </div>
          </form>
        </div>

        <div className="sectors-table-area" ref={tableAreaRef}>
          <DataTable columns={columns} data={sectors} loading={loading} />
        </div>
      </div>
    </DashboardSectionLayout>
  );
}
