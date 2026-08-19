import { FiImage } from "react-icons/fi";
import {
  ContentMediaField,
  ContentTextField,
} from "../../components/shared/ContentFields";

export default function CompanyAboutPage({ about, editing, onChange, selectedFile, onFileChange }) {
  return (
    <div className="company-page-form">
      <ContentTextField label="About Title" value={about?.about_title} editing={editing} onChange={(value) => onChange({ ...about, about_title: value })} />
      <ContentTextField
        label="About Content"
        value={about?.about_content}
        multiline
        editing={editing}
        onChange={(value) => onChange({ ...about, about_content: value })}
      />
      <ContentMediaField
        label="About Image"
        icon={<FiImage />}
        type="image"
        url={about?.about_image}
        accept="image/png,image/jpeg,image/webp"
        editing={editing}
        selectedFile={selectedFile}
        onSelect={onFileChange}
      />
    </div>
  );
}
