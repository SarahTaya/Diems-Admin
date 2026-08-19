function DetailItem({ label, value }) {
  if (value == null || value === "") return null;

  return (
    <div className="timeline-item">
      <span className="timeline-dot"></span>
      <div className="timeline-content">
        <span>{label} :</span>
        <p>{value}</p>
      </div>
    </div>
  );
}

export default function DetailEvent({
  event,
  loading = false,
  emptyMessage = "Select an event to view its details",
}) {
  if (loading || !event) {
    return (
      <aside className="detail-event">
        <h2 className="details-main-title">Details</h2>
        <div className="event-details-card event-side-state">
          {loading
            ? "Loading event details..."
            : emptyMessage}
        </div>
      </aside>
    );
  }

  return (
    <aside className="detail-event">
      <h2 className="details-main-title">Details</h2>

      <div className="event-details-card">
        <div className="event-name-box">
          <h3>{event.title}</h3>
        </div>

        <DetailItem label="Time" value={event.time} />
        <DetailItem label="Place" value={event.location} />
        <DetailItem label="Organizer name" value={event.organizer} />
        <DetailItem label="Details" value={event.description} />
        <DetailItem
          label="Expected attendance"
          value={event.expectedAttendance}
        />
        <DetailItem label="Equipment" value={event.equipmentNeeded} />

      </div>
    </aside>
  );
}
