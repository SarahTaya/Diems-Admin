import { FiRotateCcw } from "react-icons/fi";
import FiltersBar from "../share/FiltersBar";
import SearchInput from "../share/SearchInput";
import SelectFilter from "../share/SelectFilter";

const LOG_NAMES = [
  { label: "All logs", value: "" },
  { label: "System errors", value: "system_errors" },
  { label: "Actions", value: "actions" },
  { label: "Default", value: "default" },
];

const STATUSES = [
  { label: "All statuses", value: "" },
  { label: "Success", value: "success" },
  { label: "Failed", value: "failed" },
];

const EVENTS = [
  { label: "All events", value: "" },
  { label: "Created", value: "created" },
  { label: "Updated", value: "updated" },
  { label: "Notified", value: "notified" },
];

export default function ActivityLogFilters({ filters, onChange, onReset }) {
  function updateFilter(key) {
    return (event) => onChange({ ...filters, [key]: event.target.value });
  }

  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <FiltersBar>
      <div className="activity-filters-row">
        <SelectFilter
          label="Log type"
          value={filters.log_name}
          options={LOG_NAMES}
          onChange={updateFilter("log_name")}
        />
        <SelectFilter
          label="Status"
          value={filters.status}
          options={STATUSES}
          onChange={updateFilter("status")}
        />
        <SelectFilter
          label="Event"
          value={filters.event}
          options={EVENTS}
          onChange={updateFilter("event")}
        />
        <SearchInput
          label="Search"
          placeholder="Search activity logs..."
          value={filters.search}
          onChange={updateFilter("search")}
        />
        <button
          type="button"
          className="activity-reset-filters"
          onClick={onReset}
          disabled={!hasFilters}
        >
          <FiRotateCcw /> Reset
        </button>
      </div>
    </FiltersBar>
  );
}
