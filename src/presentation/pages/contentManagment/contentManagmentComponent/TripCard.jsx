
import { MdEdit, MdDeleteOutline } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";
import busIcon from "../../../../image/logo.svg";
import '../../../styles/halls.css'

export default function TripCard({ trip, onEdit, onDelete }) {
  return (
    <div className="trip-card">
      <div className="trip-icon-box">
        <img src={busIcon} alt="trip" />
      </div>

      <div className="trip-info">
        <div className="trip-head">
          <span>Destination</span>
          <span>Platform</span>
          <span>Time</span>
        </div>

        <div className="trip-values">
          <strong>{trip.destination}</strong>

          <div className="platform-list">
            {trip.platforms.map((platform) => (
              <p key={platform}>{platform}</p>
            ))}
          </div>

          <div className="time-list">
            {trip.times.map((time) => (
              <p key={time}>{time}</p>
            ))}
          </div>
        </div>
      </div>

      <button className="trip-action-btn" onClick={onEdit}>
        <MdEdit className=" edit"></MdEdit>
      </button>

      <button className="trip-action-btn" onClick={onDelete}>
       <MdDeleteOutline className=" delet"></MdDeleteOutline>
      </button>
    </div>
  );
}