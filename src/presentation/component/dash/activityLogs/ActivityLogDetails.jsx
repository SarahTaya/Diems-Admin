import {
  FiActivity,
  FiCalendar,
  FiCheckCircle,
  FiDatabase,
  FiHash,
  FiUser,
} from "react-icons/fi";

function DetailRow({ label, value }) {
  if (!value) return null;
  return (
    <div className="activity-detail-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function InfoCard({ icon, label, value }) {
  if (!value || value === "—" || value === "â€”") return null;
  return (
    <div className="activity-info-card">
      <span className="activity-info-icon">{icon}</span>
      <div>
        <small>{label}</small>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

export default function ActivityLogDetails({ log, loading }) {
  if (loading) {
    return (
      <aside className="activity-details activity-details-empty">
        <span className="activity-details-loader" />
        <h2>Loading details</h2>
      </aside>
    );
  }

  if (!log) {
    return (
      <aside className="activity-details activity-details-empty">
        <FiActivity />
        <h2>Log details</h2>
        <p>Select a row to view its information.</p>
      </aside>
    );
  }

  const subject = log.subject.data;

  return (
    <aside className="activity-details">
      <header className="activity-details-heading">
        <div className={`activity-event-icon ${log.event}`}><FiActivity /></div>
        <div>
          <span>Activity record</span>
          <h2>{log.event} <small>#{log.id}</small></h2>
        </div>
        {log.status !== "—" && log.status !== "â€”"
          ? (
            <span className={`activity-status activity-details-status ${log.status}`}>
              <FiCheckCircle /> {log.status}
            </span>
          )
          : <span className="activity-status activity-details-status unavailable">—</span>}
      </header>

      <section className="activity-description-card">
        <span>Description</span>
        <p>{log.description}</p>
      </section>

      <section className="activity-summary-grid">
        <InfoCard icon={<FiUser />} label="Performed by" value={log.causer.name} />
        <InfoCard icon={<FiDatabase />} label="Subject type" value={log.subject.type} />
        <InfoCard icon={<FiCalendar />} label="Date & time" value={log.createdAt} />
        <InfoCard icon={<FiHash />} label="Log name" value={log.logName} />
      </section>

      {subject ? (
        <section className="activity-detail-group activity-subject-card">
          <h3><FiUser /> Subject information</h3>
          <DetailRow label="Name" value={log.subject.name} />
          <DetailRow label="Email" value={subject.email} />
          <DetailRow label="Phone" value={subject.phonenumber} />
          <DetailRow label="Subject ID" value={log.subject.id} />
        </section>
      ) : (
        <section className="activity-detail-group activity-subject-card">
          <h3><FiUser /> Actor information</h3>
          <DetailRow label="Type" value={log.causer.type} />
          <DetailRow label="User ID" value={log.causer.id} />
          <DetailRow label="Subject ID" value={log.subject.id} />
        </section>
      )}

      <footer className="activity-details-footer">
        Recorded {log.humanTime || log.createdAt}
      </footer>
    </aside>
  );
}
