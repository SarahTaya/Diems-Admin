import { FiBell } from "react-icons/fi";

export default function NotificationDetails({ notification }) {
  if (!notification) {
    return (
      <aside className="notification-details empty">
        <FiBell />
        <h2>Notification details</h2>
        <p>Select a notification to view its title and message.</p>
      </aside>
    );
  }

  return (
    <aside className="notification-details">
      <span className="notification-details-label">Title</span>
      <h2>{notification.title}</h2>
      <span className="notification-details-label">Type</span>
      <span className="notification-details-type">
        {notification.type.replaceAll("_", " ")}
      </span>
      <span className="notification-details-label">Message</span>
      <p>{notification.body}</p>
    </aside>
  );
}
