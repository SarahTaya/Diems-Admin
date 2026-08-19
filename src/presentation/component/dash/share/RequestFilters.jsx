import FiltersBar from "../share/FiltersBar";
import StatusTabs from "../share/StatusTabs";
import DateFilter from "../share/DateFilter";
import SearchInput from "../share/SearchInput";
import SelectFilter from "../share/SelectFilter";
import "../../../styles/request.css";

export default function RequestFilters({
  activeTab,
  activeStatus,
  onStatusChange,
  activePaymentStatus,
  onPaymentStatusChange,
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
            { label: "Expired", value: "expired" },
            ...(activeTab === "companies"
              ? [{ label: "Action Required", value: "action_required" }]
              : [{ label: "Cancelled", value: "cancelled" }]),
          ]}
          activeItem={activeStatus}
          onChange={onStatusChange}
        />

        <SelectFilter
          label="Payment Status"
          options={[
            { label: "All", value: "all" },
            { label: "Paid", value: "paid" },
            { label: "Partial Paid", value: "partial_paid" },
            { label: "Unpaid", value: "unpaid" },
          ]}
          value={activePaymentStatus}
          onChange={(event) => onPaymentStatusChange(event.target.value)}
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
