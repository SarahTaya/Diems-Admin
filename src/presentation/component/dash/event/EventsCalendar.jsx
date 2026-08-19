export default function EventsCalendar({
  dates = [],
  dateRange = "Events timeline",
  hours = [],
  scheduleStart = 9 * 60,
  events = [],
  loading = false,
  selectedSlotId,
  onSelectEvent,
  onAddSlot,
}) {
  const dateIndexes = new Map(
    dates.map((date, index) => [date.key, index])
  );

  return (
    <section className="calendar-event">
      <h2 className="calendar-title">Events & Seminar Scheduling</h2>

      <div className="calendar-card">
        <div className="calendar-card-header">
          <h3 className="calendar-date">{dateRange}</h3>
          <button type="button" className="add-slot-btn" onClick={onAddSlot}>
            Add New Slot
          </button>
        </div>

        {loading ? (
          <div className="calendar-state">Loading events timeline...</div>
        ) : dates.length === 0 || hours.length === 0 ? (
          <div className="calendar-state">No timeline found</div>
        ) : (
          <div className="schedule-scroll">
            <div
              className="schedule-grid"
              style={{
                gridTemplateColumns: `85px repeat(${dates.length}, minmax(90px, 1fr))`,
                gridTemplateRows: `42px repeat(${hours.length}, minmax(38px, 1fr))`,
                minWidth: `${85 + dates.length * 90}px`,
              }}
            >
              <div
                className="calendar-empty-cell"
                style={{ gridColumn: 1, gridRow: 1 }}
              />

              {dates.map((day, dayIndex) => (
                <div
                  className="calendar-day"
                  key={day.key}
                  style={{ gridColumn: dayIndex + 2, gridRow: 1 }}
                >
                  {day.label}
                </div>
              ))}

              {hours.map((hour, hourIndex) => (
                <div
                  className="calendar-time"
                  key={hour.minutes}
                  style={{ gridColumn: 1, gridRow: hourIndex + 2 }}
                >
                  {hour.label}
                </div>
              ))}

              {hours.map((hour, hourIndex) =>
                dates.map((day, dayIndex) => (
                  <div
                    className="calendar-cell"
                    key={`${day.key}-${hour.minutes}`}
                    style={{
                      gridColumn: dayIndex + 2,
                      gridRow: hourIndex + 2,
                    }}
                  />
                ))
              )}

              {events.map((event) => {
                const dayIndex = dateIndexes.get(event.date);
                const startIndex = Math.round(
                  (event.startMinutes - scheduleStart) / 60
                );
                const endIndex = Math.round(
                  (event.endMinutes - scheduleStart) / 60
                );
                const isSelected = event.slotId === selectedSlotId;

                if (dayIndex === undefined || endIndex <= startIndex) {
                  return null;
                }

                return (
                  <button
                    type="button"
                    key={event.slotId}
                    className={`reservation-card ${event.isBooked ? "booked" : "available"
                      } ${isSelected ? "selected" : ""}`}
                    style={{
                      gridColumn: dayIndex + 2,
                      gridRow: `${startIndex + 2} / ${endIndex + 2}`,
                    }}
                    onClick={() => onSelectEvent(event)}
                  >
                    <h4>{event.title}</h4>
                    {event.isBooked && <p>Place: {event.location}</p>}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
