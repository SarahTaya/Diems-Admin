import { FiImage } from "react-icons/fi";
import {
  ContentMediaField,
  ContentTextField,
} from "../../components/shared/ContentFields";

export default function CompanyStatisticsPage({ stats, experience, editing, onStatsChange, onExperienceChange, selectedFile, onFileChange }) {
  return (
    <div className="company-page-form">
      <section className="company-content-group">
        <div className="company-content-group-heading">
          <h4>Statistics</h4>
          <p>Manage the statistics content displayed on the company website.</p>
        </div>

        <ContentTextField
          label="Statistics Title"
        value={stats?.stats_title}
        editing={editing}
        onChange={(value) => onStatsChange({ ...stats, stats_title: value })}
        />
        <ContentTextField
          label="Statistics Description"
          value={stats?.stats_description}
        multiline
        editing={editing}
        onChange={(value) => onStatsChange({ ...stats, stats_description: value })}
        />
        <ContentMediaField
          label="Statistics Image"
          icon={<FiImage />}
          type="image"
          url={stats?.stats_image}
        accept="image/png,image/jpeg,image/webp"
        editing={editing}
        selectedFile={selectedFile}
        onSelect={onFileChange}
        />
      </section>

      <section className="company-content-group">
        <div className="company-content-group-heading">
          <h4>Experience Video</h4>
          <p>Video shown alongside the exhibition statistics.</p>
        </div>

        <ContentTextField
          label="Experience Video URL"
          type="url"
          value={experience?.experience_video_url}
          editing={editing}
          onChange={(value) => onExperienceChange({ ...experience, experience_video_url: value })}
        />
      </section>
    </div>
  );
}
