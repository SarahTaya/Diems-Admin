


import { useState } from "react";
import AuthButton from "../../component/auth/shared/AuthButton";
import HallAction from "../../component/dash/halls/HallAction";
import HallBtn from "../../component/dash/halls/HallBtn";
import HallDetailPanel from "../../component/dash/halls/HallDetailsPanel";
import DataTable from "../../component/dash/share/DataTable";
import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import "../../styles/halls.css";
import ModelHalls from "../../component/dash/halls/ModelHalls";
import ModelForm from "../../component/dash/halls/Modelform";

export default function Halls() {
  const hallsData = [
    {
      id: "1",
      name: "Syriatel",
      area: "20km",
      description:
        "Syriatel was founded in January 2000, Syria. The license with the Government was a BOT contract for 15 years.",
      floor: "Ground",
      sectors: [
        {
          id: 1,
          character: "A",
          space: "350 m²",
          country: "Egypt",
          stalls: [
            { id: 1, name: "Stall", character: "A1" },
            { id: 2, name: "Stall", character: "A2" },
            { id: 3, name: "Stall", character: "A3" },
            { id: 4, name: "Stall", character: "A4" },
          ],
        },
        {
          id: 2,
          character: "B",
          space: "280 m²",
          country: "UAE",
          stalls: [
            { id: 5, name: "Stall", character: "B1" },
            { id: 6, name: "Stall", character: "B2" },
          ],
        },
      ],
    },
    {
      id: "2",
      name: "VIP Hall",
      area: "25km",
      description: "VIP area for visitors and meetings.",
      floor: "First",
      sectors: [
        {
          id: 3,
          character: "C",
          space: "200 m²",
          country: "Syria",
          stalls: [
            { id: 7, name: "Stall", character: "C1" },
            { id: 8, name: "Stall", character: "C2" },
          ],
        },
      ],
    },
    {
      id: "3",
      name: "Tech Hall",
      area: "30km",
      description: "Hall for technology exhibitors.",
      floor: "Second",
      sectors: [],
    },
        {
      id: "4",
      name: "Syriatel",
      area: "20km",
      description:
        "Syriatel was founded in January 2000, Syria. The license with the Government was a BOT contract for 15 years.",
      floor: "Ground",
      sectors: [
        {
          id: 1,
          character: "A",
          space: "350 m²",
          country: "Egypt",
          stalls: [
            { id: 1, name: "Stall", character: "A1" },
            { id: 2, name: "Stall", character: "A2" },
            { id: 3, name: "Stall", character: "A3" },
            { id: 4, name: "Stall", character: "A4" },
          ],
        },
        {
          id: 2,
          character: "B",
          space: "280 m²",
          country: "UAE",
          stalls: [
            { id: 5, name: "Stall", character: "B1" },
            { id: 6, name: "Stall", character: "B2" },
          ],
        },
      ],
    },

        {
      id: "5",
      name: "Syriatel",
      area: "20km",
      description:
        "Syriatel was founded in January 2000, Syria. The license with the Government was a BOT contract for 15 years.",
      floor: "Ground",
      sectors: [
        {
          id: 1,
          character: "A",
          space: "350 m²",
          country: "Egypt",
          stalls: [
            { id: 1, name: "Stall", character: "A1" },
            { id: 2, name: "Stall", character: "A2" },
            { id: 3, name: "Stall", character: "A3" },
            { id: 4, name: "Stall", character: "A4" },
          ],
        },
        {
          id: 2,
          character: "B",
          space: "280 m²",
          country: "UAE",
          stalls: [
            { id: 5, name: "Stall", character: "B1" },
            { id: 6, name: "Stall", character: "B2" },
          ],
        },
      ],
    },
  ];

  const [selectedHallId, setSelectedHallId] = useState(hallsData[0]?.id ?? null);

  const [hallFormData, setHallFormData] = useState({
    name: "",
    area: "",
    floor: "",
    description: "",
  });

  const [activeModal, setActiveModal] = useState(null);
  // null
  // { type: "hall", mode: "add" }
  // { type: "hall", mode: "edit", payload: row }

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

  function closeModal() {
    setActiveModal(null);
  }

  function handleSaveHall() {
    if (activeModal?.mode === "add") {
      console.log("Add Hall =>", hallFormData);
    } else if (activeModal?.mode === "edit") {
      console.log("Edit Hall =>", activeModal.payload?.id, hallFormData);
    }

    closeModal();
  }

  function handleDeleteHall(row) {
    console.log("Delete:", row);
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

  return (
    <DashboardSectionLayout title="Halls & Sectors">
      <div className="halls-content-layout">
        <div className="halls-left-section">
          <h2>Manage Halls</h2>

          <DataTable
            columns={hallsColumns}
            data={hallsData}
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

            <HallBtn className="new-style-forbtn">
              Add new sector
            </HallBtn>
          </div>
        </div>

        <div className="halls-right-section">
          <HallDetailPanel
            hallName={selectedHall?.name}
            sectors={selectedHall?.sectors || []}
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
          <ModelForm
            data={hallFormData}
            setData={setHallFormData}
          />
        </ModelHalls>
      )}
    </DashboardSectionLayout>
  );
}