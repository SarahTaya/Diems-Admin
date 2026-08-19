import { useEffect, useState } from "react";
import AuthButton from "../../component/auth/shared/AuthButton";
import HallAction from "../../component/dash/halls/HallAction";
import HallBtn from "../../component/dash/halls/HallBtn";
import HallDetailPanel from "../../component/dash/halls/HallDetailsPanel";
import DataTable from "../../component/dash/share/DataTable";
import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import "../../styles/halls.css";
import ModelHalls from "../../component/dash/halls/ModelHalls";
import ModelForm from "../../component/dash/halls/ModelForm";
import {
  addHall,
  assignSectorToHall,
  autoAssignBooths,
  createBooth,
  deleteBooth,
  deleteHall,
  detachSectorFromHall,
  getHalls,
  getSectors,
  updateHall,
} from "../../../domain/halls/HallsService";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../config/toastService";

export default function Halls() {
  const [hallsData, setHallsData] = useState([]);
  const [hallsLoading, setHallsLoading] = useState(true);
  const [sectorsData, setSectorsData] = useState([]);
  const [selectedHallId, setSelectedHallId] = useState(null);

  const [hallFormData, setHallFormData] = useState({
    name: "",
    area: "",
    floor: "",
    description: "",
  });
  const [sectorFormData, setSectorFormData] = useState({
    hall_id: "",
    sector_id: "",
  });
  const [boothFormData, setBoothFormData] = useState({
    hall_id: "",
    sector_id: "",
    booth_number: "",
    booth_type: "",
    equipment_type: "",
    size_sqm: "",
  });

  const [activeModal, setActiveModal] = useState(null);
  const [autoAssigning, setAutoAssigning] = useState(false);
  const [autoAssignResult, setAutoAssignResult] = useState(null);
  // null
  // { type: "hall", mode: "add" }
  // { type: "hall", mode: "edit", payload: row }
  // { type: "sector", mode: "assign" }
  // { type: "booth", mode: "add", payload: sector }

  useEffect(() => {
    async function fetchHalls() {
      try {
        const halls = await getHalls();
        setHallsData(halls);
        setSelectedHallId((currentId) => currentId || halls[0]?.id || null);
      } catch (err) {
        showErrorToast(err.response?.data?.message || "Failed to fetch halls");
      } finally {
        setHallsLoading(false);
      }
    }

    fetchHalls();
  }, []);

  useEffect(() => {
    async function fetchSectors() {
      try {
        const sectors = await getSectors();
        setSectorsData(sectors);
      } catch (err) {
        showErrorToast(
          err.response?.data?.message || "Failed to fetch sectors"
        );
      }
    }

    fetchSectors();
  }, []);

  const selectedHall = hallsData.find((hall) => hall.id === selectedHallId);

  function openAddHallModal() {
    setHallFormData({
      name: "",
      area: "",
      floor: "",
      description: "",
    });

    setActiveModal({
      type: "hall",
      mode: "add",
    });
  }

  function openEditHallModal(row) {
    setHallFormData({
      name: row.name || "",
      area: row.area || "",
      floor: row.floor || "",
      description: row.description || "",
    });

    setActiveModal({
      type: "hall",
      mode: "edit",
      payload: row,
    });
  }

  function openAssignSectorModal() {
    if (!selectedHallId && hallsData.length === 0) {
      showErrorToast("Add a hall first");
      return;
    }

    setSectorFormData({
      hall_id: selectedHallId || hallsData[0]?.id || "",
      sector_id: "",
    });

    setActiveModal({
      type: "sector",
      mode: "assign",
    });
  }

  function openAddBoothModal(sector) {
    if (!selectedHallId) {
      showErrorToast("Select a hall first");
      return;
    }

    setBoothFormData({
      hall_id: selectedHallId,
      sector_id: sector.id,
      booth_number: "",
      booth_type: "",
      equipment_type: "",
      size_sqm: "",
    });

    setActiveModal({
      type: "booth",
      mode: "add",
      payload: sector,
    });
  }

  function closeModal() {
    setActiveModal(null);
  }

  async function handleSaveHall() {
    if (activeModal?.mode === "add") {
      try {
        const addedHall = await addHall(hallFormData);

        setHallsData((prev) => [...prev, addedHall]);
        setSelectedHallId(addedHall.id);
        showSuccessToast("Hall added successfully");
        closeModal();
      } catch (err) {
        showErrorToast(err.response?.data?.message || "Failed to add hall");
      }

      return;
    } else if (activeModal?.mode === "edit") {
      try {
        const updatedHall = await updateHall({
          ...hallFormData,
          id: activeModal.payload?.id,
        });

        setHallsData((prev) =>
          prev.map((hall) => (hall.id === updatedHall.id ? updatedHall : hall))
        );
        setSelectedHallId(updatedHall.id);
        showSuccessToast("Hall updated successfully");
        closeModal();
      } catch (err) {
        showErrorToast(err.response?.data?.message || "Failed to update hall");
      }

      return;
    }
  }

  async function handleAssignSector() {
    const hallId = Number(sectorFormData.hall_id);
    const sectorId = Number(sectorFormData.sector_id);

    if (!hallId || !sectorId) {
      showErrorToast("Select hall and sector");
      return;
    }

    const targetHall = hallsData.find((hall) => hall.id === hallId);
    const alreadyAssigned = targetHall?.sectors?.some(
      (sector) => sector.id === sectorId
    );

    if (alreadyAssigned) {
      showErrorToast("This sector is already assigned to this hall");
      return;
    }

    try {
      await assignSectorToHall({
        hall_id: hallId,
        sector_id: sectorId,
      });

      const selectedSector = sectorsData.find((sector) => sector.id === sectorId);

      if (!selectedSector) {
        showErrorToast("Selected sector was not found");
        return;
      }

      setHallsData((prev) =>
        prev.map((hall) =>
          hall.id === hallId
            ? {
                ...hall,
                sectors: [...(hall.sectors || []), selectedSector],
              }
            : hall
        )
      );
      setSelectedHallId(hallId);
      showSuccessToast("Sector assigned successfully");
      closeModal();
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || "Failed to assign sector"
      );
    }
  }

  async function handleCreateBooth() {
    const hallId = Number(boothFormData.hall_id);
    const sectorId = Number(boothFormData.sector_id);

    if (
      !hallId ||
      !sectorId ||
      !boothFormData.booth_number ||
      !boothFormData.booth_type ||
      !boothFormData.equipment_type ||
      !boothFormData.size_sqm
    ) {
      showErrorToast("Fill all booth fields");
      return;
    }

    try {
      const createdBooth = await createBooth({
        ...boothFormData,
        hall_id: hallId,
        sector_id: sectorId,
      });

      setHallsData((prev) =>
        prev.map((hall) =>
          hall.id === hallId
            ? {
                ...hall,
                sectors: (hall.sectors || []).map((sector) =>
                  sector.id === sectorId
                    ? {
                        ...sector,
                        stalls: [...(sector.stalls || []), createdBooth],
                      }
                    : sector
                ),
              }
            : hall
        )
      );

      setSelectedHallId(hallId);
      showSuccessToast("Booth created successfully");
      closeModal();
    } catch (err) {
      showErrorToast(err.response?.data?.message || "Failed to create booth");
    }
  }

  async function handleDeleteBooth(sector, booth) {
    const confirmed = window.confirm("Are you sure you want to delete?");

    if (!confirmed) {
      return;
    }

    try {
      await deleteBooth(booth.id);

      setHallsData((prev) =>
        prev.map((hall) =>
          hall.id === selectedHallId
            ? {
                ...hall,
                sectors: (hall.sectors || []).map((currentSector) =>
                  currentSector.id === sector.id
                    ? {
                        ...currentSector,
                        stalls: (currentSector.stalls || []).filter(
                          (stall) => stall.id !== booth.id
                        ),
                      }
                    : currentSector
                ),
              }
            : hall
        )
      );

      showSuccessToast("Booth deleted successfully");
    } catch (err) {
      showErrorToast(err.response?.data?.message || "Failed to delete booth");
    }
  }

  async function handleDetachSector(sector) {
    if (!selectedHallId || !sector?.id) {
      showErrorToast("Select a hall and sector first");
      return;
    }

    const confirmed = window.confirm(
      `Unassign "${sector.name}" sector from this hall?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await detachSectorFromHall({
        hall_id: selectedHallId,
        sector_id: sector.id,
      });

      setHallsData((prev) =>
        prev.map((hall) =>
          hall.id === selectedHallId
            ? {
                ...hall,
                sectors: (hall.sectors || []).filter(
                  (currentSector) => currentSector.id !== sector.id
                ),
              }
            : hall
        )
      );

      showSuccessToast("Sector unassigned successfully");
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || "Failed to unassign sector"
      );
    }
  }

  async function handleDeleteHall(row) {
    try {
      await deleteHall(row.id);

      setHallsData((prev) => {
        const nextHalls = prev.filter((hall) => hall.id !== row.id);

        if (selectedHallId === row.id) {
          setSelectedHallId(nextHalls[0]?.id || null);
        }

        return nextHalls;
      });

      showSuccessToast("Hall deleted successfully");
    } catch (err) {
      showErrorToast(err.response?.data?.message || "Failed to delete hall");
    }
  }

  async function handleAutoAssignBooths() {
    const confirmed = window.confirm(
      "Auto assign booths to approved paid company requests?"
    );

    if (!confirmed) {
      return;
    }

    try {
      setAutoAssigning(true);
      const result = await autoAssignBooths();
      setAutoAssignResult(result);
      showSuccessToast(result.message || "Auto assign done successfully");

      const halls = await getHalls();
      setHallsData(halls);
      setSelectedHallId((currentId) => currentId || halls[0]?.id || null);
    } catch (err) {
      showErrorToast(
        err.response?.data?.message || "Failed to auto assign booths"
      );
    } finally {
      setAutoAssigning(false);
    }
  }

  const hallsColumns = [
    { key: "name", title: "Name" },
    { key: "area", title: "Space" },
    { key: "description", title: "Description" },
    { key: "floor", title: "Floor" },
    {
      key: "action",
      title: "Actions",
      render: (row) => (
        <HallAction
          onEdit={() => openEditHallModal(row)}
          onDelete={() => handleDeleteHall(row)}
        />
      ),
    },
  ];

  const assignHallId = Number(sectorFormData.hall_id);
  const assignHall = hallsData.find((hall) => hall.id === assignHallId);
  const assignHallSectorIds = new Set(
    (assignHall?.sectors || []).map((sector) => sector.id)
  );
  const availableSectors = sectorsData.filter(
    (sector) => !assignHallSectorIds.has(sector.id)
  );

  return (
    <DashboardSectionLayout title="Halls & Sectors">
      <div className="halls-content-layout">
        <div className="halls-left-section">
          <div className="halls-section-header">
            <h2>Manage Halls</h2>
            <HallBtn
              className="auto-assign-btn"
              onClick={handleAutoAssignBooths}
              disabled={autoAssigning}
            >
              {autoAssigning ? "Assigning..." : "Auto Assign"}
            </HallBtn>
          </div>

          <DataTable
            columns={hallsColumns}
            data={hallsData}
            loading={hallsLoading}
            selectedRowId={selectedHallId}
            onRowClick={(row) => setSelectedHallId(row.id)}
          />

          <div className="style-btn">
            <AuthButton
              className="new-style-forbtn"
              onClick={openAddHallModal}
            >
              Add new hall
            </AuthButton>

            <HallBtn
              className="new-style-forbtn"
              onClick={openAssignSectorModal}
            >
              Add new sector
            </HallBtn>
          </div>
        </div>

        <div className="halls-right-section">
          <HallDetailPanel
            hallName={selectedHall?.name}
            sectors={selectedHall?.sectors || []}
            onAddStall={openAddBoothModal}
            onDeleteStall={handleDeleteBooth}
            onDetachSector={handleDetachSector}
          />
        </div>
      </div>

      {activeModal?.type === "hall" && (
        <ModelHalls
          title={activeModal.mode === "add" ? "Add Hall" : "Edit Hall"}
          onClose={closeModal}
          onSave={handleSaveHall}
          saveLabel={activeModal.mode === "add" ? "Add Hall" : "Save Changes"}
        >
          <ModelForm data={hallFormData} setData={setHallFormData} />
        </ModelHalls>
      )}

      {activeModal?.type === "sector" && (
        <ModelHalls
          title="Add Sector"
          onClose={closeModal}
          onSave={handleAssignSector}
          saveLabel="Add Sector"
        >
          <ModelForm
            mode="sector"
            data={sectorFormData}
            setData={setSectorFormData}
            halls={hallsData}
            sectors={availableSectors}
          />
        </ModelHalls>
      )}

      {activeModal?.type === "booth" && (
        <ModelHalls
          title="Add Booth"
          onClose={closeModal}
          onSave={handleCreateBooth}
          saveLabel="Add Booth"
        >
          <ModelForm
            mode="booth"
            data={boothFormData}
            setData={setBoothFormData}
          />
        </ModelHalls>
      )}

      {autoAssignResult && (
        <div
          className="auto-assign-overlay"
          onClick={() => setAutoAssignResult(null)}
        >
          <div
            className="auto-assign-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auto-assign-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="auto-assign-header">
              <div>
                <h2 id="auto-assign-title">Auto Assign Result</h2>
                <p>{autoAssignResult.message}</p>
              </div>
              <button type="button" onClick={() => setAutoAssignResult(null)}>
                ×
              </button>
            </div>

            <div className="auto-assign-summary">
              <div>
                <span>Assigned</span>
                <strong>{autoAssignResult.summary.successfullyAssigned}</strong>
              </div>
              <div>
                <span>Not Assigned</span>
                <strong>{autoAssignResult.summary.failedToAssign}</strong>
              </div>
            </div>

            <div className="auto-assign-list">
              <h3>Unassigned Companies</h3>
              {autoAssignResult.unassignedRequests.length > 0 ? (
                <div className="auto-assign-table-wrap">
                  <table className="auto-assign-table">
                    <thead>
                      <tr>
                        <th>Company</th>
                        <th>Sector</th>
                        <th>Status</th>
                        <th>Payment</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {autoAssignResult.unassignedRequests.map((request) => (
                        <tr key={request.id}>
                          <td>{request.companyName}</td>
                          <td>{request.sector}</td>
                          <td>{request.requestStatus}</td>
                          <td>{request.paymentStatus}</td>
                          <td>{request.requestDate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="auto-assign-empty">
                  All eligible companies were assigned.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </DashboardSectionLayout>
  );
}
