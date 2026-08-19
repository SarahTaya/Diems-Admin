import {
  getActivityLogDetailsApi,
  getActivityLogsApi,
} from "../../data/activityLogs/ActivityLogsApi";

function localizedText(value) {
  if (!value) return "—";
  if (typeof value === "string") return value;
  return value.en || value.ar || Object.values(value).find(Boolean) || "—";
}

function mapActivityLog(item) {
  const causerName = item.causer?.name || "";
  const subjectName = localizedText(item.subject?.data?.name);

  return {
    id: item.id,
    logName: item.log_name || "default",
    event: item.event || "unknown",
    description: localizedText(item.description),
    status: item.properties?.status || item.status || "—",
    causer: {
      id: item.causer?.id || null,
      name: causerName || "System",
      type: item.causer?.type || (item.causer ? "Unknown" : "System"),
    },
    subject: {
      id: item.subject?.id || null,
      type: item.subject?.type || "—",
      name: subjectName,
      data: item.subject?.data || null,
    },
    properties: item.properties || {},
    createdAt: item.created_at,
    humanTime: item.human_time || "",
  };
}

export async function getActivityLogs(filters = {}) {
  const response = await getActivityLogsApi(filters);
  const items = response?.data?.items || response?.data || [];
  return Array.isArray(items) ? items.map(mapActivityLog) : [];
}

export async function getActivityLogDetails(id) {
  const response = await getActivityLogDetailsApi(id);
  return response?.data ? mapActivityLog(response.data) : null;
}
