import { FiBell, FiTrash2 } from "react-icons/fi";

function formatNotificationDate(value) {
  if (!value) return "";
  return new Intl.DateTimeFormat("en", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

export default function NotificationItem({ notification, selected, onSelect, onDelete }) {
  const unread = notification.status === "unread";

  return (
    <article
      className={`notification-item ${unread ? "unread" : ""} ${selected ? "selected" : ""}`}
      onClick={() => onSelect(notification)}
    >
      <div className="notification-item-icon"><FiBell /></div>
      <div className="notification-item-content">
        <div className="notification-item-heading">
          <h3>{notification.title}</h3>
          {unread && <span className="notification-unread-dot" aria-label="Unread" />}
        </div>
        <p>{notification.body}</p>
        <div className="notification-meta">
          <span className="notification-type-badge">
            {notification.type.replaceAll("_", " ")}
          </span>
          <span>{notification.sender}</span>
          <span>{formatNotificationDate(notification.createdAt)}</span>
        </div>
      </div>
      <button
        type="button"
        className="notification-delete-btn"
        aria-label={`Delete ${notification.title}`}
        title="Delete notification"
        onClick={(event) => {
          event.stopPropagation();
          onDelete(notification);
        }}
      >
        <FiTrash2 />
      </button>
    </article>
  );
}
