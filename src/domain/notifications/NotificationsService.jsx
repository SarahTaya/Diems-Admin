import {
  deleteNotificationApi,
  getNotificationsApi,
  markNotificationAsReadApi,
} from "../../data/notifications/NotificationsApi";

function mapNotification(item) {
  return {
    id: item.id,
    title: item.title || "Untitled notification",
    body: item.body || "",
    type: item.type || "general",
    status: item.status || "unread",
    sender: item.sender || "system",
    createdAt: item.created_at,
  };
}

export async function getNotifications(page = 1, filters = {}) {
  const params = { page };
  if (filters.type && filters.type !== "all") params.type = filters.type;
  if (filters.status && filters.status !== "all") params.status = filters.status;

  const response = await getNotificationsApi(params);
  const items = response?.data?.items || response?.data || [];

  return {
    message: response?.message,
    items: Array.isArray(items) ? items.map(mapNotification) : [],
    pagination: response?.data?.pagination || {
      current_page: 1,
      has_more_pages: false,
    },
  };
}

export async function getUnreadNotificationsCount() {
  let page = 1;
  let count = 0;
  let hasMorePages = false;

  do {
    const result = await getNotifications(page, { status: "unread" });
    count += result.items.length;
    hasMorePages = Boolean(result.pagination?.has_more_pages);
    page += 1;
  } while (hasMorePages);

  return count;
}

export async function markNotificationAsRead(id) {
  return markNotificationAsReadApi(id);
}

export async function deleteNotification(id) {
  return deleteNotificationApi(id);
}
