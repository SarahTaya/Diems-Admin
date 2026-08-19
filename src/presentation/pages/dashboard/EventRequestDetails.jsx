import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import {
  DetailField,
  StatusRibbon,
} from "../../component/dash/requests/RequestDetailShared";
import { getEventRequestDetails } from "../../../domain/requests/RequestsService";
import { assignHallToEvent } from "../../../domain/events/EventsService";
import { getHallOptions } from "../../../domain/halls/HallsService";
import { showErrorToast, showSuccessToast } from "../../../config/toastService";
import "../../styles/eventRequestDetails.css";

export default function EventRequestDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [halls, setHalls] = useState([]);
  const [hallsLoading, setHallsLoading] = useState(false);
  const [selectedHallId, setSelectedHallId] = useState("");
  const [assigningHall, setAssigningHall] = useState(false);

  useEffect(() => {
    async function fetchDetails() {
      try {
        setLoading(true);
        const requestDetails = await getEventRequestDetails(id);
        setDetails(requestDetails);
      } catch (err) {
        showErrorToast(
          err.response?.data?.message || "Failed to fetch event details"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [id]);

  const isPending = details?.requestStatus?.toLowerCase() === "pending";

  useEffect(() => {
    if (!isPending) return;

    async function fetchHalls() {
      try {
        setHallsLoading(true);
        setHalls(await getHallOptions());
      } catch (err) {
        showErrorToast(err.response?.data?.message || "Failed to fetch halls");
      } finally {
        setHallsLoading(false);
      }
    }

    fetchHalls();
  }, [isPending]);

  async function handleAssignHall() {
    if (!selectedHallId) {
      showErrorToast("Select a hall first");
      return;
    }

    try {
      setAssigningHall(true);
      const message = await assignHallToEvent({
        event_id: details.eventId,
        hall_id: Number(selectedHallId),
      });
      const selectedHall = halls.find(
        (hall) => hall.id === Number(selectedHallId)
      );

      setDetails((current) => ({
        ...current,
        hallId: Number(selectedHallId),
        location: {
          ...current.location,
          hall_id: Number(selectedHallId),
          hall_name: selectedHall?.name || current.location?.hall_name,
        },
      }));
      showSuccessToast(message || "Hall assigned to event successfully");
    } catch (err) {
      showErrorToast(err.response?.data?.message || "Failed to assign hall to event");
    } finally {
      setAssigningHall(false);
    }
  }

  return (
    <DashboardSectionLayout
      title="Event Details"
      showContentPanel={false}
      className="event-details-layout"
      rightContent={
        <button
          type="button"
          className="event-details-back-btn"
          onClick={() => navigate("/dash/requests")}
        >
          Back
        </button>
      }
    >
      {loading ? (
        <div className="event-details-state">Loading details...</div>
      ) : !details ? (
        <div className="event-details-state">No details found</div>
      ) : (
        <div className="event-details-page">
          <h2 className="event-card-title">Event information</h2>

          <div className="event-request-details-card">
            <StatusRibbon
              value={details.requestStatus}
              className="event-status-ribbon"
            />

            <div className="event-details-main">
              <DetailField
                className="event-detail-field"
                label="Events name"
                value={details.title}
              />
              <DetailField
                className="event-detail-field"
                label="Section"
                value={details.location?.sector_name}
              />
              <DetailField
                className="event-detail-field"
                label="Hall"
                value={details.location?.hall_name}
              />
              <DetailField
                className="event-detail-field"
                label="Date"
                value={details.timing?.date}
              />
              <DetailField
                className="event-detail-field"
                label="Time"
                value={`${details.timing?.start_time || ""} - ${
                  details.timing?.end_time || ""
                }`}
              />
              <DetailField
                className="event-detail-field"
                label="Expected attendance"
                value={details.expectedAttendance}
              />

              <h3>Description of the event</h3>
              <p className="event-description">
                {details.description || "No description"}
              </p>
            </div>

            <aside className="event-more-card">
              <h3>More Details:</h3>
              {isPending && (
                <div className="event-request-hall-assignment">
                  <label htmlFor="event-request-hall-select">Hall assignment</label>
                  <p>Select a hall before approving this request.</p>
                  <select
                    id="event-request-hall-select"
                    value={selectedHallId}
                    onChange={(event) => setSelectedHallId(event.target.value)}
                    disabled={hallsLoading || assigningHall}
                  >
                    <option value="">
                      {hallsLoading ? "Loading halls..." : "Select hall"}
                    </option>
                    {halls.map((hall) => (
                      <option key={hall.id} value={hall.id}>{hall.name}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleAssignHall}
                    disabled={!selectedHallId || hallsLoading || assigningHall}
                  >
                    {assigningHall ? "Assigning..." : "Assign hall"}
                  </button>
                </div>
              )}
              <DetailField
                className="event-more-field"
                label="Organizer"
                value={details.organizer?.name}
              />
              <DetailField
                className="event-more-field"
                label="Email"
                value={details.organizer?.email}
              />
              <DetailField
                className="event-more-field"
                label="Phone"
                value={details.organizer?.phone}
              />
              <DetailField
                className="event-more-field"
                label="Equipment"
                value={details.equipmentNeeded}
              />
              <DetailField
                className="event-more-field"
                label="Payment status"
                value={details.paymentStatus}
              />
              <DetailField
                className="event-more-field"
                label="Total price"
                value={details.financials?.total_price}
              />
              <DetailField
                className="event-more-field"
                label="Paid amount"
                value={details.financials?.paid_amount}
              />
            </aside>
          </div>
        </div>
      )}
    </DashboardSectionLayout>
  );
}
