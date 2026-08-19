import { httpClient } from "../http/Client";

export async function getEventsTimelineApi() {
  const response = await httpClient.get("admin/timeline");
  return response.data;
}

export async function addEventSlotApi({ slot_date, start_time, end_time }) {
  const response = await httpClient.post("admin/add-slot", {
    slot_date,
    start_time,
    end_time,
  });
  return response.data;
}

export async function assignHallToEventApi({ event_id, hall_id }) {
  const response = await httpClient.post("admin/assign-hall", {
    event_id,
    hall_id,
  });
  return response.data;
}
