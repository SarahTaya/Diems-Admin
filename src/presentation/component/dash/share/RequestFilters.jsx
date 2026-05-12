import FiltersBar from "../share/FiltersBar";
import StatusTabs from "../share/StatusTabs";
import DateFilter from "../share/DateFilter";
import SearchInput from "../share/SearchInput";
import "../../../styles/request.css";

export default function RequestFilters({
  activeTab,
  activeStatus,
  onStatusChange,
  searchValue,
  onSearchChange,
  dateValue,
  onDateChange,
}) {
  return (
    <FiltersBar>
      <div className="filters-row">
        <StatusTabs
          label="Filter by Status"
          items={[
            { label: "All", value: "all" },
            { label: "Pending", value: "pending" },
            { label: "Approved", value: "approved" },
            { label: "Rejected", value: "rejected" },
          ]}
          activeItem={activeStatus}
          onChange={onStatusChange}
        />

        <DateFilter
          label="Filter by Date"
          value={dateValue}
          onChange={onDateChange}
        />

        <SearchInput
          label={
            activeTab === "companies"
              ? "Search by Company Name"
              : "Search by Event Name"
          }
          placeholder="Search..."
          value={searchValue}
          onChange={onSearchChange}
        />
      </div>
    </FiltersBar>
  );
}