import { useEffect, useState } from "react";
import { FiCheck, FiEdit3, FiPlus, FiTrash2 } from "react-icons/fi";
import { showErrorToast } from "../../../../config/toastService";
import {
  getActivityLogDetails,
  getActivityLogs,
} from "../../../../domain/activityLogs/ActivityLogsService";
import ActivityLogDetails from "../../../component/dash/activityLogs/ActivityLogDetails";
import ActivityLogFilters from "../../../component/dash/activityLogs/ActivityLogFilters";
import DataTable from "../../../component/dash/share/DataTable";
import DashboardSectionLayout from "../../../component/dash/templates/RequestSection";
import "../../../styles/activityLogs.css";

const EVENT_ICONS = {
  created: <FiPlus />,
  updated: <FiEdit3 />,
  deleted: <FiTrash2 />,
};

const EMPTY_ACTIVITY_FILTERS = {
  log_name: "",
  status: "",
  event: "",
  search: "",
};

function StatusBadge({ status }) {
  if (!status || status === "—" || status === "â€”") {
    return <span className="activity-status unavailable">—</span>;
  }

  const normalized = status.toLowerCase().replaceAll(" ", "-");
  return (
    <span className={`activity-status ${normalized}`}>
      <span className="activity-badge-dot" />
      {status}
    </span>
  );
}

function EventBadge({ event }) {
  const normalized = event.toLowerCase();
  return (
    <span className={`activity-event ${normalized}`}>
      {EVENT_ICONS[normalized] || <FiCheck />}
      {event}
    </span>
  );
}

export default function ActivityLogs() {
  const [logs, setLogs] = useState([]);
  const [selectedLog, setSelectedLog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [filters, setFilters] = useState(EMPTY_ACTIVITY_FILTERS);

  async function selectLog(log, showError = true) {
    setSelectedLog(log);
    setDetailsLoading(true);
    try {
      const details = await getActivityLogDetails(log.id);
      if (details) setSelectedLog(details);
    } catch (error) {
      if (showError) {
        showErrorToast(error.response?.data?.message || "Failed to fetch log details");
      }
    } finally {
      setDetailsLoading(false);
    }
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
    async function loadLogs() {
      try {
        setLoading(true);
        const { search, ...serverFilters } = filters;
        const result = await getActivityLogs(serverFilters);
        const query = search.trim().toLowerCase();
        const visibleLogs = query
          ? result.filter((log) => {
            const searchableValues = [
              log.id,
              log.logName,
              log.status,
              log.event,
              log.description,
              log.causer.name,
              log.causer.type,
              log.subject.name,
              log.subject.type,
              log.createdAt,
              log.humanTime,
            ];

            return searchableValues.some((value) =>
              String(value || "").toLowerCase().includes(query)
            );
          })
          : result;

        setLogs(visibleLogs);
        if (visibleLogs[0]) {
          await selectLog(visibleLogs[0], false);
        } else {
          setSelectedLog(null);
        }
      } catch (error) {
        showErrorToast(error.response?.data?.message || "Failed to fetch activity logs");
      } finally {
        setLoading(false);
      }
    }
    loadLogs();
    }, filters.search ? 350 : 0);

    return () => clearTimeout(timeoutId);
  }, [filters]);

  const columns = [
    {
      key: "logName",
      title: "LogName",
      render: (row) => (
        <div className="activity-log-name">
          {/* <strong>#{row.id}</strong> */}
          <span>{row.logName}</span>
        </div>
      ),
    },
    { key: "status", title: "Status", render: (row) => <StatusBadge status={row.status} /> },
    { key: "event", title: "Event", render: (row) => <EventBadge event={row.event} /> },
    { key: "causer", title: "Performed by", render: (row) => row.causer.name },
    {
      key: "subject",
      title: "Subject",
      render: (row) => row.subject.name !== "—" && row.subject.name !== "â€”"
        ? row.subject.name
        : row.subject.type,
    },
    {
      key: "createdAt",
      title: "Time",
      render: (row) => (
        <div className="activity-time">
          <span>{row.createdAt}</span>
          <small>{row.humanTime}</small>
        </div>
      ),
    },
  ];

  return (
    <DashboardSectionLayout title="Activity Log" className="activity-logs-body">
      <ActivityLogFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(EMPTY_ACTIVITY_FILTERS)}
      />
      <div className="activity-logs-layout">
        <div className="activity-table-area">
          <DataTable
            columns={columns}
            data={logs}
            loading={loading}
            selectedRowId={selectedLog?.id}
            onRowClick={selectLog}
          />
        </div>
        <ActivityLogDetails log={selectedLog} loading={detailsLoading} />
      </div>
    </DashboardSectionLayout>
  );
}
