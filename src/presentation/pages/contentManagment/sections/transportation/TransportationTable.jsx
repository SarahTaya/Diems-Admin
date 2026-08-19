import { FiEdit2, FiExternalLink, FiTrash2 } from "react-icons/fi";
import { lineName } from "./transportationUtils";

export default function TransportationTable({ content, deletingId, onEdit, onDelete }) {
  return (
    <div className="transport-table-wrap">
      <table className="transport-table">
        <thead>
          <tr>
            <th>Name</th><th>Interval</th><th>Start Time</th><th>End Time</th>
            <th>Google Maps</th><th>Image</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {content.lines.map((line) => (
            <tr key={line.id}>
              <td><strong>{lineName(line.name)}</strong></td>
              <td>{content.intervalMinutes} min</td>
              <td>{content.openTime}</td>
              <td>{content.closeTime}</td>
              <td><a href={line.google_maps_url} target="_blank" rel="noreferrer">Open map <FiExternalLink /></a></td>
              <td><a href={line.image} target="_blank" rel="noreferrer">View image <FiExternalLink /></a></td>
              <td>
                <div className="transport-actions">
                  <button type="button" className="edit" onClick={() => onEdit(line)} title="Edit line"><FiEdit2 /></button>
                  <button type="button" className="delete" onClick={() => onDelete(line)} disabled={deletingId === line.id} title="Delete line"><FiTrash2 /></button>
                </div>
              </td>
            </tr>
          ))}
          {!content.lines.length && <tr><td colSpan="7" className="transport-empty">No transportation lines found.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}
