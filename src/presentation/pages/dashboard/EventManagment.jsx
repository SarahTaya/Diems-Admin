import { useCallback, useEffect, useState } from "react";
import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import DetailEvent from "../../component/dash/event/DetailsEvent";
import EventsCalendar from "../../component/dash/event/EventsCalendar";
import AddSlotModal from "../../component/dash/event/AddSlotModal";
import {
  addEventSlot,
  getEventsTimeline,
} from "../../../domain/events/EventsService";
import { getEventRequestDetails } from "../../../domain/requests/RequestsService";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../config/toastService";
import "../../styles/event.css";

const emptyTimeline = {
  dates: [],
  dateRange: "Events timeline",
  hours: [],
  scheduleStart: 9 * 60,
  events: [],
};

function combineEventDetails(event, details) {
  return {
    title: details?.title || event.title,
    time: `${details?.timing?.start_time || event.startTime} - ${
      details?.timing?.end_time || event.endTime
    }`,
    location: details?.location?.hall_name || event.location,
    organizer: details?.organizer?.name || "Unknown",
    description: details?.description || "No description",
    expectedAttendance: details?.expectedAttendance,
    equipmentNeeded: details?.equipmentNeeded,
  };
}

function inputTimeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function getEventErrorMessage(error, fallback) {
  const responseData = error.response?.data;
  const errors = responseData?.errors;

  if (Array.isArray(errors)) {
    const firstError = errors.flat(Infinity)[0];

    if (typeof firstError === "string") return firstError;
    if (firstError?.message) return firstError.message;
  }

  if (errors && typeof errors === "object") {
    const firstError = Object.values(errors).flat(Infinity)[0];

    if (typeof firstError === "string") return firstError;
    if (firstError?.message) return firstError.message;
  }

  return responseData?.message || fallback;
}

export default function EventManagment() {
  const [timeline, setTimeline] = useState(emptyTimeline);
  const [timelineLoading, setTimelineLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [eventDetails, setEventDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [showSlotModal, setShowSlotModal] = useState(false);
  const [slotSaving, setSlotSaving] = useState(false);
  const [slotFormData, setSlotFormData] = useState({
    slot_date: "",
    start_time: "",
    end_time: "",
  });

  const selectEvent = useCallback(async (event) => {
    setSelectedEvent(event);

    if (!event.isBooked) {
      setDetailsLoading(false);
      setEventDetails(null);
      return;
    }

    setDetailsLoading(true);

    try {
      const details = await getEventRequestDetails(event.eventId);
      setEventDetails(combineEventDetails(event, details));
    } catch (err) {
      setEventDetails(combineEventDetails(event, null));
      showErrorToast(
        getEventErrorMessage(err, "Failed to fetch event details")
      );
    } finally {
      setDetailsLoading(false);
    }
  }, []);

  useEffect(() => {
    async function fetchTimeline() {
      try {
        setTimelineLoading(true);
        const timelineData = await getEventsTimeline();
        setTimeline(timelineData);

        const firstBookedEvent = timelineData.events.find(
          (event) => event.isBooked
        );

        if (firstBookedEvent) {
          await selectEvent(firstBookedEvent);
        }
      } catch (err) {
        showErrorToast(
          getEventErrorMessage(err, "Failed to fetch events timeline")
        );
      } finally {
        setTimelineLoading(false);
      }
    }

    fetchTimeline();
  }, [selectEvent]);

  function openSlotModal() {
    setSlotFormData({
      slot_date: timeline.dates[0]?.key || "",
      start_time: "",
      end_time: "",
    });
    setShowSlotModal(true);
  }

  function closeSlotModal() {
    if (!slotSaving) setShowSlotModal(false);
  }

  function updateSlotField(field, value) {
    setSlotFormData((current) => ({ ...current, [field]: value }));
  }

  async function handleAddSlot() {
    if (
      !slotFormData.slot_date ||
      !slotFormData.start_time ||
      !slotFormData.end_time
    ) {
      showErrorToast("Select the date, start time and end time");
      return;
    }

    const startMinutes = inputTimeToMinutes(slotFormData.start_time);
    const endMinutes = inputTimeToMinutes(slotFormData.end_time);

    if (endMinutes <= startMinutes) {
      showErrorToast("End time must be after start time");
      return;
    }

    try {
      setSlotSaving(true);
      await addEventSlot(slotFormData);
      const updatedTimeline = await getEventsTimeline();
      setTimeline(updatedTimeline);
      setShowSlotModal(false);
      showSuccessToast("Slot added successfully");
    } catch (err) {
      showErrorToast(getEventErrorMessage(err, "Failed to add slot"));
    } finally {
      setSlotSaving(false);
    }
  }

  return (
    <>
      <DashboardSectionLayout showContentPanel={false} title="Events Details">
        <div className="content-event">
          <DetailEvent
            event={eventDetails}
            loading={detailsLoading}
            emptyMessage={
              selectedEvent && !selectedEvent.isBooked
                ? "This time slot is not booked. No event details available."
                : "Select an event to view its details"
            }
          />

          <EventsCalendar
            dates={timeline.dates}
            dateRange={timeline.dateRange}
            hours={timeline.hours}
            scheduleStart={timeline.scheduleStart}
            events={timeline.events}
            loading={timelineLoading}
            selectedSlotId={selectedEvent?.slotId}
            onSelectEvent={selectEvent}
            onAddSlot={openSlotModal}
          />
        </div>
      </DashboardSectionLayout>

      {showSlotModal && (
        <AddSlotModal
          data={slotFormData}
          saving={slotSaving}
          onChange={updateSlotField}
          onClose={closeSlotModal}
          onSave={handleAddSlot}
        />
      )}
    </>
  );
}
