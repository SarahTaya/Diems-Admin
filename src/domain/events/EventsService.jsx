import {
  addEventSlotApi,
  assignHallToEventApi,
  getEventsTimelineApi,
} from "../../data/events/EventsApi";

function timeToMinutes(time = "") {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (!match) return 0;

  let hour = Number(match[1]) % 12;
  const minute = Number(match[2]);

  if (match[3].toUpperCase() === "PM") hour += 12;

  return hour * 60 + minute;
}

function formatDay(date) {
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    day: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

function formatMinutes(minutes) {
  const hour24 = Math.floor(minutes / 60);
  const minute = minutes % 60;
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;

  return `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
}

function inputTimeToApiTime(time) {
  const [hour, minute] = time.split(":").map(Number);
  const period = hour >= 12 ? "PM" : "AM";
  const hour12 = hour % 12 || 12;

  return `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
}

function formatDateRange(dates) {
  if (dates.length === 0) return "Events timeline";

  const first = new Date(`${dates[0]}T00:00:00`);
  const last = new Date(`${dates[dates.length - 1]}T00:00:00`);
  const month = new Intl.DateTimeFormat("en-US", { month: "long" }).format(
    first
  );

  if (
    first.getFullYear() === last.getFullYear() &&
    first.getMonth() === last.getMonth()
  ) {
    return `${month} ${first.getDate()}-${last.getDate()}, ${first.getFullYear()}`;
  }

  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return `${formatter.format(first)} - ${formatter.format(last)}`;
}

export async function getEventsTimeline() {
  const response = await getEventsTimelineApi();
  const timeline = response?.data?.timeline || {};
  const dateKeys = Object.keys(timeline).sort();
  const slots = dateKeys.flatMap((date) => timeline[date] || []);
  const startTimes = slots.map((slot) => timeToMinutes(slot.start_time));
  const endTimes = slots.map((slot) => timeToMinutes(slot.end_time));
  const scheduleStart = Math.min(9 * 60, ...startTimes);
  const scheduleEnd = Math.max(9 * 60, ...endTimes);
  const hours = [];

  for (let minutes = scheduleStart; minutes < scheduleEnd; minutes += 60) {
    hours.push({ minutes, label: formatMinutes(minutes) });
  }

  const events = slots.map((slot) => {
    const isBooked = Boolean(slot.is_booked && slot.event_details);

    return {
      slotId: slot.slot_id,
      eventId: slot.event_details?.event_id || null,
      title: slot.event_details?.event_title || "Not booked",
      location: slot.event_details?.hall || "",
      date: slot.date,
      startTime: slot.start_time,
      endTime: slot.end_time,
      startMinutes: timeToMinutes(slot.start_time),
      endMinutes: timeToMinutes(slot.end_time),
      isBooked,
    };
  }).sort(
    (first, second) =>
      first.date.localeCompare(second.date) ||
      first.startMinutes - second.startMinutes ||
      first.endMinutes - second.endMinutes
  );

  return {
    dates: dateKeys.map((date) => ({ key: date, label: formatDay(date) })),
    dateRange: formatDateRange(dateKeys),
    hours,
    scheduleStart,
    events,
  };
}

export async function addEventSlot({ slot_date, start_time, end_time }) {
  await addEventSlotApi({
    slot_date,
    start_time: inputTimeToApiTime(start_time),
    end_time: inputTimeToApiTime(end_time),
  });
}

export async function assignHallToEvent({ event_id, hall_id }) {
  const response = await assignHallToEventApi({ event_id, hall_id });
  return response?.message;
}
