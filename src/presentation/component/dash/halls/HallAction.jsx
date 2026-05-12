import "../../../styles/request.css";
import { MdEdit, MdDeleteOutline } from "react-icons/md";
import { MdModeEdit } from "react-icons/md";
import { RiDeleteBin5Line } from "react-icons/ri";

export default function HallAction({ onEdit, onDelete }) {
  return (
    <div className="table-hall-actions">
      <button type="button" className="action-icon edit" onClick={(e) => {
          e.stopPropagation();
          onEdit();
        }}>
        < MdModeEdit/>
      </button>

      <button type="button" className="action-icon delete"  onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}>
        <RiDeleteBin5Line />
      </button>
    </div>
  );
}