import { FiCalendar, FiClock, FiMail, FiPhone } from "react-icons/fi";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import {
  EMPTY_VALUE,
  dateInputValue,
  displayDate,
  displayTime,
  timeInputValue,
  valueText,
} from "./profileUtils";
import { ContentTextField } from "../../components/shared/ContentFields";

function InfoField({ icon, label, value, editing, type = "text", onChange }) {
  return (
    <div className="profile-info-item">
      <span className="profile-info-label">{label}</span>
      <div className="profile-info-field">
        <span className="profile-info-icon">{icon}</span>
        {editing ? <input type={type} value={value || ""} onChange={onChange} /> : <strong>{value || EMPTY_VALUE}</strong>}
      </div>
    </div>
  );
}

function SocialField({ href, icon, label, platform, editing, onChange }) {
  return (
    <div className={`profile-social-item ${editing ? "editing" : ""}`}>
      <a className={`profile-social-link ${platform} ${href ? "" : "disabled"}`} href={!editing && href ? href : undefined} target={!editing && href ? "_blank" : undefined} rel={!editing && href ? "noreferrer" : undefined} aria-label={label} title={label}>
        {icon}
      </a>
      {editing && <input type="url" aria-label={`${label} URL`} value={href || ""} onChange={onChange} placeholder={`${label} URL`} />}
    </div>
  );
}

export default function ProfileFields({ profile, draft, editing, setField, setNested }) {
  return (
    <>
      <div className="profile-main-details">
        {[
          ["Name", "name"],
          ["Session", "session"],
          ["Address", "address"],
        ].map(([label, field]) => (
          <ContentTextField
            key={field}
            label={label}
            value={
              editing
                ? field === "session"
                  ? draft[field]
                  : valueText(draft[field])
                : field === "session"
                  ? profile[field]
                  : valueText(profile[field])
            }
            editing={editing}
            onChange={(value) => setField(field, value)}
          />
        ))}
      </div>

      <ContentTextField
        label="Bio"
        value={editing ? valueText(draft.bio) : valueText(profile.bio)}
        editing={editing}
        multiline
        onChange={(value) => setField("bio", value)}
      />

      <div className="profile-groups">
        <div className="profile-group">
          <h4>Dates & Working Hours</h4>
          <div className="profile-info-grid four-columns">
            <InfoField icon={<FiCalendar />} label="Start Date" editing={editing} type="date" value={editing ? dateInputValue(draft.dates?.start) : displayDate(profile.dates?.start)} onChange={(event) => setNested("dates", "start", event.target.value)} />
            <InfoField icon={<FiCalendar />} label="End Date" editing={editing} type="date" value={editing ? dateInputValue(draft.dates?.end) : displayDate(profile.dates?.end)} onChange={(event) => setNested("dates", "end", event.target.value)} />
            <InfoField icon={<FiClock />} label="Opening Time" editing={editing} type="time" value={editing ? timeInputValue(draft.working_hours?.open) : displayTime(profile.working_hours?.open)} onChange={(event) => setNested("working_hours", "open", event.target.value)} />
            <InfoField icon={<FiClock />} label="Closing Time" editing={editing} type="time" value={editing ? timeInputValue(draft.working_hours?.close) : displayTime(profile.working_hours?.close)} onChange={(event) => setNested("working_hours", "close", event.target.value)} />
          </div>
        </div>

        <div className="profile-group">
          <h4>Contact Information</h4>
          <div className="profile-info-grid three-columns">
            <InfoField icon={<FiMail />} label="Email" editing={editing} type="email" value={editing ? draft.contact?.email : profile.contact?.email} onChange={(event) => setNested("contact", "email", event.target.value)} />
            <InfoField icon={<FiPhone />} label="Phone" editing={editing} value={editing ? draft.contact?.phone : profile.contact?.phone} onChange={(event) => setNested("contact", "phone", event.target.value)} />
            <InfoField icon={<FiPhone />} label="Emergency Phone" editing={editing} value={editing ? draft.contact?.emergency_phone : profile.contact?.emergency_phone} onChange={(event) => setNested("contact", "emergency_phone", event.target.value)} />
          </div>
        </div>

        <div className="profile-group">
          <h4>Social Media</h4>
          <div className="profile-socials">
            <SocialField href={editing ? draft.social?.facebook : profile.social?.facebook} icon={<FaFacebookF />} label="Facebook" platform="facebook" editing={editing} onChange={(event) => setNested("social", "facebook", event.target.value)} />
            <SocialField href={editing ? draft.social?.instagram : profile.social?.instagram} icon={<FaInstagram />} label="Instagram" platform="instagram" editing={editing} onChange={(event) => setNested("social", "instagram", event.target.value)} />
            <SocialField href={editing ? draft.social?.x : profile.social?.x} icon={<FaXTwitter />} label="X" platform="x" editing={editing} onChange={(event) => setNested("social", "x", event.target.value)} />
          </div>
        </div>
      </div>
    </>
  );
}
