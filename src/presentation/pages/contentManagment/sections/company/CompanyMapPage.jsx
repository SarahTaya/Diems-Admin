import { FiMap } from "react-icons/fi";
import {
  ContentMediaField,
  ContentTextField,
} from "../../components/shared/ContentFields";

export default function CompanyMapPage({ map, editing, onChange, selectedFile, onFileChange }) {
  return (
    <div className="company-page-form">
      <ContentTextField
        label="Map Section Title"
        value={map?.cp_fairgrounds_plan_title}
        editing={editing}
        onChange={(value) => onChange({ ...map, cp_fairgrounds_plan_title: value })}
      />
      <ContentMediaField
        label="Fairgrounds Plan Image"
        icon={<FiMap />}
        type="image"
        url={map?.cp_fairgrounds_plan_image}
        accept="image/png,image/jpeg,image/webp"
        editing={editing}
        selectedFile={selectedFile}
        onSelect={onFileChange}
      />
    </div>
  );
}
