import { MdLinkOff } from "react-icons/md";

export default function SectorCard({ name, onDetach }) {
  return (
    <div className="sector-card">
      <div className="sector-top">
        <span className="sector-country">{name}</span>
        {onDetach && (
          <button
            type="button"
            className="sector-detach-btn"
            title="Unassign sector from hall"
            aria-label={`Unassign ${name} sector from hall`}
            onClick={onDetach}
          >
            <MdLinkOff />
          </button>
        )}
      </div>
    </div>
  );
}
