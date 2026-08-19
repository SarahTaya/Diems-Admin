import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TopSwitchTabs from "../../component/dash/share/TopSwitchTabs";
import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import RequestFilters from "../../component/dash/share/RequestFilters";
import DataTable from "../../component/dash/share/DataTable";
import RequestActionsCell from "../../component/dash/share/RequestActionsCell";
import ChangeRequestStatusModal from "../../component/dash/requests/ChangeRequestStatusModal";
import {
  getCompanyRequests,
  getEventRequests,
  updateCompanyRequestStatus,
  updateEventRequestStatus,
} from "../../../domain/requests/RequestsService";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../config/toastService";

const COMPANY_REQUEST_STATUSES = [
  "pending",
  "approved",
  "rejected",
  "expired",
  "action_required",
];

const EVENT_REQUEST_STATUSES = [
  "pending",
  "approved",
  "rejected",
  "expired",
  "cancelled",
];

function getValidationMessage(error, fallback) {
  const responseData = error.response?.data;
  const errors = responseData?.errors;

  if (typeof errors === "string" && errors.trim()) {
    return errors;
  }

  if (errors && typeof errors === "object") {
    const messages = Object.values(errors)
      .flat(Infinity)
      .map((item) =>
        typeof item === "string" ? item : item?.message
      )
      .filter(Boolean);

    if (messages.length > 0) {
      return [...new Set(messages)].join(" | ");
    }
  }

  return (
    responseData?.message ||
    responseData?.error ||
    error.message ||
    fallback
  );
}

export default function Request() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("companies");
  const [activeStatus, setActiveStatus] = useState("all");
  const [activePaymentStatus, setActivePaymentStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [date, setDate] = useState("");
  const [companiesData, setCompaniesData] = useState([]);
  const [eventsData, setEventsData] = useState([]);
  const [updatingCompanyId, setUpdatingCompanyId] = useState(null);
  const [updatingEventId, setUpdatingEventId] = useState(null);
  const [statusModal, setStatusModal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [companyPage, setCompanyPage] = useState(1);
  const [companyPagination, setCompanyPagination] = useState({
    current_page: 1,
    last_page: 1,
    total: 0,
  });
  const [eventPage, setEventPage] = useState(1);
  const [eventPagination, setEventPagination] = useState({
    current_page: 1,
    last_page: 1,
    total: 0,
  });

  useEffect(() => {
    async function fetchEventRequests() {
      if (activeTab === "companies") {
        return;
      }

      try {
        setLoading(true);
        const eventRequests = await getEventRequests({
          requestStatus: activeStatus,
          paymentStatus: activePaymentStatus,
          date,
          search,
          page: eventPage,
        });

        setEventsData(eventRequests.items);
        setEventPagination(eventRequests.pagination);
      } catch (err) {
        showErrorToast(
          err.response?.data?.message || "Failed to fetch requests"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchEventRequests();
  }, [activeTab, activeStatus, activePaymentStatus, date, search, eventPage]);

  useEffect(() => {
    async function fetchCompanyRequests() {
      if (activeTab !== "companies") {
        return;
      }

      try {
        setLoading(true);
        const companyRequests = await getCompanyRequests({
          requestStatus: activeStatus,
          paymentStatus: activePaymentStatus,
          date,
          search,
          page: companyPage,
        });

        setCompaniesData(companyRequests.items);
        setCompanyPagination(companyRequests.pagination);
      } catch (err) {
        showErrorToast(
          err.response?.data?.message || "Failed to fetch company requests"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchCompanyRequests();
  }, [activeTab, activeStatus, activePaymentStatus, date, search, companyPage]);

  function handleViewDetails(row) {
    const requestType = activeTab === "companies" ? "company" : "event";
    navigate(`/dash/requests/${requestType}/${row.id}`);
  }

  async function handleCompanyStatusChange(row, status, adminNotes) {
    try {
      setUpdatingCompanyId(row.id);
      const result = await updateCompanyRequestStatus(row.id, status, adminNotes);
      console.log("Company status update response:", result);
      setCompaniesData((current) =>
        current.map((company) =>
          company.id === row.id ? { ...company, status: result.status } : company
        )
      );
      showSuccessToast(
        result.message || "Company status updated successfully"
      );
      setStatusModal(null);
    } catch (err) {
      console.error("Company status update error:", err.response?.data || err);
      showErrorToast(getValidationMessage(err, "Failed to update company status"));
    } finally {
      setUpdatingCompanyId(null);
    }
  }

  async function handleEventStatusChange(row, status) {
    try {
      setUpdatingEventId(row.id);
      console.log("Event status update payload:", {
        request_id: row.id,
        status,
      });
      const result = await updateEventRequestStatus(row.id, status);
      console.log("Event status update response:", result);
      setEventsData((current) =>
        current.map((event) =>
          event.id === row.id ? { ...event, status: result.status } : event
        )
      );
      showSuccessToast(result.message || "Event status updated successfully");
      setStatusModal(null);
    } catch (err) {
      console.error("Event status update error:", err.response?.data || err);
      showErrorToast(getValidationMessage(err, "Failed to update event status"));
    } finally {
      setUpdatingEventId(null);
    }
  }

  function handleStatusChange(status) {
    setActiveStatus(status);
    setCompanyPage(1);
    setEventPage(1);
  }

  function handleTabChange(tab) {
    setActiveTab(tab);
    setActiveStatus("all");
    setCompanyPage(1);
    setEventPage(1);
  }

  function handleDateChange(value) {
    setDate(value);
    setCompanyPage(1);
    setEventPage(1);
  }

  function handlePaymentStatusChange(status) {
    setActivePaymentStatus(status);
    setCompanyPage(1);
    setEventPage(1);
  }

  function handleSearchChange(event) {
    setSearch(event.target.value);
    setCompanyPage(1);
    setEventPage(1);
  }


  const companiesColumns = [
    { key: "name", title: "Company Name" },
    { key: "sector", title: "Sector" },
    {
      key: "status",
      title: "Status",
      render: (row) => (
        <span className={`status-text ${row.status?.toLowerCase() || ""}`}>
          {row.status}
        </span>
      ),
    },
    {
      key: "paymentStatus",
      title: "Payment Status",
      render: (row) => (
        <span
          className={`status-text ${row.paymentStatus?.toLowerCase() || ""}`}
        >
          {row.paymentStatus}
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
          onChangeStatus={() => setStatusModal({ type: "company", row })}
          statusOptions={COMPANY_REQUEST_STATUSES}
          statusUpdating={updatingCompanyId === row.id}
        />
      ),
    },
  ];

  const eventsColumns = [
    { key: "name", title: "Event Name" },
    // { key: "description", title: "Description" },
    { key: "category", title: "Category" },
    {
      key: "status",
      title: "Status",
      render: (row) => (
        <span className={`status-text ${row.status?.toLowerCase() || ""}`}>
          {row.status}
        </span>
      ),
    },
    {
      key: "paymentStatus",
      title: "Payment Status",
      render: (row) => (
        <span
          className={`status-text ${row.paymentStatus?.toLowerCase() || ""}`}
        >
          {row.paymentStatus}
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
          onChangeStatus={() => setStatusModal({ type: "event", row })}
          statusOptions={EVENT_REQUEST_STATUSES}
          statusUpdating={updatingEventId === row.id}
        />
      ),
    },
  ];

  const currentColumns =
    activeTab === "companies" ? companiesColumns : eventsColumns;

  const currentData =
    activeTab === "companies" ? companiesData : eventsData;

  const currentPagination =
    activeTab === "companies" ? companyPagination : eventPagination;
// //////////////////////////////////////////////////////////////////
  const filtersSummary = [
    `Status: ${activeStatus === "all" ? "All" : activeStatus}`,
    `Date: ${date || "All"}`,
    `Showing: ${currentData.length}`,
    `Total: ${currentPagination.total}`,
    `Page: ${currentPagination.current_page} / ${currentPagination.last_page}`,
  ].join(" | ");
// ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  function handlePreviousPage() {
    if (activeTab === "companies") {
      setCompanyPage((page) => Math.max(page - 1, 1));
      return;
    }

    setEventPage((page) => Math.max(page - 1, 1));
  }

  function handleNextPage() {
    if (activeTab === "companies") {
      setCompanyPage((page) => Math.min(page + 1, currentPagination.last_page));
      return;
    }

    setEventPage((page) => Math.min(page + 1, currentPagination.last_page));
  }


  return (

    <DashboardSectionLayout
      title="Request Managment"
      topCenterContent={
        <TopSwitchTabs
          items={
            [
              { label: "companies", value: "companies" },
              { label: "Events", value: "events" },
            ]
          }
          activeItem={activeTab}
          onChange={handleTabChange}
        ></TopSwitchTabs>
      }
    >

        <RequestFilters
          activeTab={activeTab}
          activeStatus={activeStatus}
          onStatusChange={handleStatusChange}
          activePaymentStatus={activePaymentStatus}
          onPaymentStatusChange={handlePaymentStatusChange}
          searchValue={search}
          onSearchChange={handleSearchChange}
          dateValue={date}
          onDateChange={handleDateChange}
        />

      {/* <div className="filters-summary">{filtersSummary}</div> */}


      <DataTable columns={currentColumns} data={currentData} loading={loading} />

      <ChangeRequestStatusModal
        request={statusModal?.row}
        statusOptions={statusModal?.type === "event" ? EVENT_REQUEST_STATUSES : COMPANY_REQUEST_STATUSES}
        showAdminNotes={statusModal?.type !== "event"}
        submitting={
          statusModal?.type === "event"
            ? updatingEventId === statusModal?.row.id
            : updatingCompanyId === statusModal?.row.id
        }
        onClose={() => setStatusModal(null)}
        onSubmit={(status, adminNotes) => {
          if (statusModal.type === "event") {
            handleEventStatusChange(statusModal.row, status);
          } else {
            handleCompanyStatusChange(statusModal.row, status, adminNotes);
          }
        }}
      />

      {currentPagination.last_page > 1 && (
        <div className="pagination-actions">
          <button
            type="button"
            className="pagination-btn"
            disabled={currentPagination.current_page <= 1}
            onClick={handlePreviousPage}
          >
            Previous
          </button>
          <span>
            Page {currentPagination.current_page} of {currentPagination.last_page}
          </span>
          <button
            type="button"
            className="pagination-btn"
            disabled={currentPagination.current_page >= currentPagination.last_page}
            onClick={handleNextPage}
          >
            Next
          </button>
        </div>
      )}
    </DashboardSectionLayout>

  )
}
