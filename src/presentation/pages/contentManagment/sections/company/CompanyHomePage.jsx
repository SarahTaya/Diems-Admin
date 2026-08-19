import { FiImage } from "react-icons/fi";
import {
  ContentMediaField,
  ContentTextField,
} from "../../components/shared/ContentFields";

export default function CompanyHomePage({ hero, editing, onChange, selectedFile, onFileChange }) {
  return (
    <div className="company-page-form">
      <ContentTextField label="Hero Title" value={hero?.hero_title} editing={editing} onChange={(value) => onChange({ ...hero, hero_title: value })} />
      <ContentTextField
        label="Hero Subtitle"
        value={hero?.hero_subtitle}
        multiline
        editing={editing}
        onChange={(value) => onChange({ ...hero, hero_subtitle: value })}
      />
      <ContentMediaField
        label="Hero Image"
        icon={<FiImage />}
        type="image"
        url={hero?.hero_image}
        accept="image/png,image/jpeg,image/webp"
        editing={editing}
        selectedFile={selectedFile}
        onSelect={onFileChange}
      />
    </div>
  );
}
