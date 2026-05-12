export default function DetailEvent({ event }) {
  if (!event) return null;

  return (
    <aside className="detail-event">
      <h2 className="details-main-title">Details</h2>

      <div className="event-details-card">
        <div className="event-name-box">
          <h3>{event.title}</h3>
        </div>

        <div className="timeline-item">
          <span className="timeline-dot"></span>
          <div className="timeline-content">
            <span>Time :</span>
            <p>{event.time}</p>
          </div>
        </div>

        <div className="timeline-item">
          <span className="timeline-dot"></span>
          <div className="timeline-content">
            <span>Place :</span>
            <p>{event.location}</p>
          </div>
        </div>

        <div className="timeline-item">
          <span className="timeline-dot"></span>
          <div className="timeline-content">
            <span>Organizer name :</span>
            <p>{event.organizer}</p>
          </div>
        </div>

        <div className="timeline-item">
          <span className="timeline-dot"></span>
          <div className="timeline-content">
            <span>Details :</span>
            <p>{event.description}</p>
          </div>
        </div>

        <div className="timeline-item">
          <span className="timeline-dot"></span>
          <div className="timeline-content">
            <span>Documents :</span>

            <div className="documents-row">
              {event.documents.map((doc, index) => (
                <div className="pdf-icon" key={index}>
                  PDF
                </div>
              ))}
            </div>
          </div>
        </div>

        <button className="cancel-event-btn">cancellation ×</button>
      </div>
    </aside>
  );
}