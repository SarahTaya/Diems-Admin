import { FiImage, FiVideo } from "react-icons/fi";
import {
  ContentMediaField,
  ContentTextField,
} from "../../components/shared/ContentFields";

export default function VisitorFields({ content, editing, title, onTitleChange, logoFile, onLogoChange, videoFile, onVideoChange }) {
  return (
    <>
      <ContentTextField
        label="Welcome Title"
        value={editing ? title : content.title}
        editing={editing}
        onChange={onTitleChange}
      />
      <div className="visitor-media-grid">
        <ContentMediaField label="Syria Logo" icon={<FiImage />} type="image" url={content.logo} editing={editing} accept="image/png,image/jpeg,image/webp" selectedFile={logoFile} onSelect={onLogoChange} />
        <ContentMediaField label="Welcome Video" icon={<FiVideo />} type="video" url={content.video} editing={editing} accept="video/mp4,video/webm" selectedFile={videoFile} onSelect={onVideoChange} />
      </div>
    </>
  );
}
