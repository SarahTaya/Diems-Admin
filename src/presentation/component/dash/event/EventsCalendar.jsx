const days = ["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18", "Sat 19", "Sun 20"];

const hours = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
  "8:00 PM",
];

export default function EventsCalendar({
  events,
  selectedEventId,
  onSelectEvent,
}) {
  const startHour = 9;

  return (
    <section className="calendar-event">
      <h2 className="calendar-title">Events & Seminar Scheduling</h2>

      <div className="calendar-card">
        <h3 className="calendar-date">October 14-20-2026</h3>

        <div className="schedule-grid">
          <div
            className="calendar-empty-cell"
            style={{ gridColumn: 1, gridRow: 1 }}
          />

          {days.map((day, dayIndex) => (
            <div
              className="calendar-day"
              key={day}
              style={{
                gridColumn: dayIndex + 2,
                gridRow: 1,
              }}
            >
              {day}
            </div>
          ))}

          {hours.map((hour, hourIndex) => (
            <div
              className="calendar-time"
              key={hour}
              style={{
                gridColumn: 1,
                gridRow: hourIndex + 2,
              }}
            >
              {hour}
            </div>
          ))}

          {hours.map((hour, hourIndex) =>
            days.map((day, dayIndex) => (
              <div
                className="calendar-cell"
                key={`${day}-${hour}`}
                style={{
                  gridColumn: dayIndex + 2,
                  gridRow: hourIndex + 2,
                }}
              />
            ))
          )}

          {events.map((event) => {
            const isSelected = event.id === selectedEventId;

            return (
              <button
                key={event.id}
                className={`reservation-card ${isSelected ? "selected" : ""}`}
                style={{
                  gridColumn: event.dayIndex + 2,
                  gridRow: `${event.startHour - startHour + 2} / ${
                    event.endHour - startHour + 2
                  }`,
                }}
                onClick={() => onSelectEvent(event)}
              >
                <h4>{event.title}</h4>
                <p>Place: {event.location}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}