import { useState } from "react";
import TopSwitchTabs from "../../component/dash/share/TopSwitchTabs";
import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import RequestFilters from "../../component/dash/share/RequestFilters";
import DataTable from "../../component/dash/share/DataTable";
import RequestActionsCell from "../../component/dash/share/RequestActionsCell";

export default function Request() {
  const [activeTab, setActiveTab] = useState("companies");
  const [activeStatus, setActiveStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");

  function handleViewDetails(row) {
    console.log("View details:", row);
  }

  function handleChangeStatus(row) {
    console.log("Change status:", row);
  }


  const companiesColumns = [
    { key: "name", title: "Company Name" },
    { key: "sector", title: "Sector" },
    {
      key: "status", title: "Status", render: (row) => (
        <span className={`status-text ${row.status.toLowerCase()}`}>
          {row.status}
        </span>
      ),
    },
    { key: "date", title: "Request Date" },
    {
      key: "actions",
      title: "Actions",
      render: (row) => (
        <RequestActionsCell
          row={row}
          onViewDetails={handleViewDetails}
          onChangeStatus={handleChangeStatus}
        />
      ),
    },
  ];

  const eventsColumns = [
    { key: "name", title: "Event Name" },
    { key: "category", title: "Category" },
    {
      key: "status", title: "Status", render: (row) => (
        <span className={`status-text ${row.status.toLowerCase()}`}>
          {row.status}
        </span>
      ),
    },
    { key: "date", title: "Request Date" },
    {
      key: "actions",
      title: "Actions",
      render: (row) => (
        <RequestActionsCell
          row={row}
          onViewDetails={handleViewDetails}
          onChangeStatus={handleChangeStatus}
        />
      ),
    },
  ];

  const companiesData = [
    {
      id: 1,
      name: "Alpha Company",
      sector: "Technology",
      status: "Pending",
      date: "2026-04-10",
    },
    {
      id: 1,
      name: "Alpha Company",
      sector: "Technology",
      status: "expierd",
      date: "2026-04-10",
    },
    {
      id: 2,
      name: "Beta Group",
      sector: "Industry",
      status: "Approved",
      date: "2026-04-12",
    },
    {
      id: 1,
      name: "Alpha Company",
      sector: "Technology",
      status: "paid",
      date: "2026-04-10",
    },
    {
      id: 2,
      name: "Beta Group",
      sector: "Industry",
      status: "rejected",
      date: "2026-04-12",
    },
  ];

  const eventsData = [
    {
      id: 1,
      name: "Expo Event",
      category: "Business",
      status: "Pending",
      date: "2026-04-15",
    },
    {
      id: 2,
      name: "Tech Forum",
      category: "Conference",
      status: "Rejected",
      date: "2026-04-18",
    },
  ];

  const currentColumns =
    activeTab === "companies" ? companiesColumns : eventsColumns;

  const currentData =
    activeTab === "companies" ? companiesData : eventsData;


  return (

    <DashboardSectionLayout
      title="Request Managment"
      topCenterContent={
        <TopSwitchTabs
          items={
            [
              { label: "companies", value: "companies" },
              { label: "Events", value: "ee" },
            ]
          }
          activeItem={activeTab}
          onChange={setActiveTab}
        ></TopSwitchTabs>
      }
    >

      <RequestFilters
        activeTab={activeTab}
        activeStatus={activeStatus}
        onStatusChange={setActiveStatus}
        searchValue={search}
        onSearchChange={(e) => setSearch(e.target.value)}
        dateValue={date}
        onDateChange={setDate}
      />

      {/* {activeTab === "companies" ? (
                <div>جدول الشركات</div>
            ) : (
                <div>جدول الفعاليات</div>
            )} */}

      <DataTable columns={currentColumns} data={currentData} />
    </DashboardSectionLayout>

  )
}