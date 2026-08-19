import { useEffect, useMemo, useState } from "react";
import { FiBell, FiSearch } from "react-icons/fi";
import NotificationDetails from "../../component/dash/notifications/NotificationDetails";
import NotificationItem from "../../component/dash/notifications/NotificationItem";
import {
  deleteNotification,
  getNotifications,
  markNotificationAsRead,
} from "../../../domain/notifications/NotificationsService";
import { showErrorToast, showSuccessToast } from "../../../config/toastService";
import "../../styles/notifications.css";

const NOTIFICATION_TYPES = [
  "company_request",
  "event_request",
  "visitor_complaint",
  "company_complaint",
  "system_error",
];

const NOTIFICATION_STATUSES = ["unread", "read"];

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [selected, setSelected] = useState(null);
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ current_page: 1, has_more_pages: false });

  useEffect(() => {
    async function loadNotifications() {
      try {
        setLoading(true);
        const result = await getNotifications(page, {
          type: typeFilter,
          status: statusFilter,
        });
        console.log("Notifications response:", result);
        setNotifications(result.items);
        setPagination(result.pagination);
        setSelected((current) =>
          result.items.find((item) => item.id === current?.id) || result.items[0] || null
        );
      } catch (error) {
        console.error("Notifications fetch error:", error.response?.data || error);
        showErrorToast(error.response?.data?.message || "Failed to fetch notifications");
      } finally {
        setLoading(false);
      }
    }

    loadNotifications();
  }, [page, typeFilter, statusFilter]);

  const visibleNotifications = useMemo(() => { 
    const query = search.trim().toLowerCase();
    return notifications.filter((notification) => {
      const matchesSearch = !query ||
        notification.title.toLowerCase().includes(query) ||
        notification.body.toLowerCase().includes(query);
      return matchesSearch;
    });
  }, [notifications, search]);

  async function handleSelect(notification) {
    setSelected(notification);
    if (notification.status !== "unread") return;

    try {
      const response = await markNotificationAsRead(notification.id);
      console.log("Mark notification as read response:", response);
      setNotifications((current) => current.map((item) =>
        item.id === notification.id ? { ...item, status: "read" } : item
      ));
      setSelected((current) => current?.id === notification.id ? { ...current, status: "read" } : current);
      window.dispatchEvent(new CustomEvent("notifications:changed"));
    } catch (error) {
      console.error("Mark notification as read error:", error.response?.data || error);
      showErrorToast(error.response?.data?.message || "Failed to mark notification as read");
    }
  }

  async function handleDelete(notification) {
    if (!window.confirm(`Delete “${notification.title}”?`)) return;

    try {
      const response = await deleteNotification(notification.id);
      console.log("Delete notification response:", response);
      const remaining = notifications.filter((item) => item.id !== notification.id);
      setNotifications(remaining);
      if (selected?.id === notification.id) setSelected(remaining[0] || null);
      window.dispatchEvent(new CustomEvent("notifications:changed"));
      showSuccessToast(response?.message || "Notification deleted successfully");
    } catch (error) {
      console.error("Delete notification error:", error.response?.data || error);
      showErrorToast(error.response?.data?.message || "Failed to delete notification");
    }
  }

  const unreadCount = notifications.filter((item) => item.status === "unread").length;

  return (
    <main className="notifications-page">
      <header className="notifications-page-header">
        <div>
          <span className="notifications-eyebrow">Inbox</span>
          <h1>Notifications</h1>
          <p>{unreadCount} unread · {notifications.length} shown on this page</p>
        </div>
        <div className="notifications-title-icon"><FiBell /></div>
      </header>

      <section className="notifications-layout">
        <div className="notifications-inbox">
          <div className="notifications-toolbar">
            <div className="notification-filters">
              <label>
                <span>Type</span>
                <select value={typeFilter} onChange={(event) => { setTypeFilter(event.target.value); setPage(1); }}>
                  <option value="all">All types</option>
                  {NOTIFICATION_TYPES.map((type) => (
                    <option key={type} value={type}>{type.replaceAll("_", " ")}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Status</span>
                <select value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }}>
                  <option value="all">All statuses</option>
                  {NOTIFICATION_STATUSES.map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </label>
            </div>
            <label className="notifications-search">
              <FiSearch />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search notifications" />
            </label>
          </div>

          <div className="notifications-list">
            {loading ? (
              <div className="notifications-state">Loading notifications...</div>
            ) : visibleNotifications.length ? (
              visibleNotifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  selected={selected?.id === notification.id}
                  onSelect={handleSelect}
                  onDelete={handleDelete}
                />
              ))
            ) : (
              <div className="notifications-state">No notifications found.</div>
            )}
          </div>

          {(pagination.current_page > 1 || pagination.has_more_pages) && (
            <div className="notifications-pagination">
              <button disabled={pagination.current_page <= 1} onClick={() => setPage((value) => value - 1)}>Previous</button>
              <span>Page {pagination.current_page}</span>
              <button disabled={!pagination.has_more_pages} onClick={() => setPage((value) => value + 1)}>Next</button>
            </div>
          )}
        </div>

        <NotificationDetails notification={selected} />
      </section>
    </main>
  );
}
