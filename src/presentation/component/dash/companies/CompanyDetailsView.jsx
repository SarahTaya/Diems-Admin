import { useNavigate } from "react-router-dom";
import DashboardSectionLayout from "../templates/RequestSection";
import {
  DetailField,
  StatusRibbon,
} from "../requests/RequestDetailShared";
import "../../../styles/companyRequestDetails.css";

function CompanyLogo({ logo, name, className = "" }) {
  return (
    <div className={`company-logo-mark ${logo ? "joined-company-logo" : ""} ${className}`}>
      {logo ? <img src={logo} alt={name} /> : name?.slice(0, 3).toUpperCase()}
    </div>
  );
}

export default function CompanyDetailsView({
  loading,
  details,
  backTo,
  sideTitle,
  status,
  country,
  mainFields = [],
  pills = [],
  description,
  documents = null,
  sideFields = [],
  sideExtraContent = null,
  extraMainContent = null,
}) {
  const navigate = useNavigate();

  return (
    <DashboardSectionLayout
      title="Company Details"
      showContentPanel={false}
      className="company-details-layout"
      rightContent={
        <button
          type="button"
          className="company-details-back-btn"
          onClick={() => navigate(backTo)}
        >
          Back
        </button>
      }
    >
      {loading ? (
        <div className="company-details-state">Loading details...</div>
      ) : !details ? (
        <div className="company-details-state">No details found</div>
      ) : (
        <div className="company-details-page">
          <div className="company-detail-headings">
            <h2>Company information</h2>
            <h2>{sideTitle}</h2>
          </div>

          <div className="company-detail-grid">
            <div className="company-info-card">
              <CompanyLogo logo={details.logo} name={details.name} />

              <div className="company-country-badge">
                <span>Country</span>
                <strong>{country || "Unknown"}</strong>
              </div>

              <div className="company-main-fields">
                {mainFields.map((field) => (
                  <DetailField
                    key={field.label}
                    className="company-detail-field"
                    label={field.label}
                    value={field.value}
                  />
                ))}
              </div>

              {pills.length > 0 && (
                <div className="company-green-pills">
                  {pills.map((pill) => (
                    <div key={pill.label}>
                      <span>{pill.label}</span>
                      <strong>{pill.value}</strong>
                    </div>
                  ))}
                </div>
              )}

              <h3>Information about company</h3>
              <p className="company-description">
                {description || "No description"}
              </p>

              {extraMainContent}

              {documents && (
                <div className="company-documents">
                  {documents.length > 0 ? (
                    documents.map((doc) => (
                      <a
                        key={doc.id}
                        href={doc.file_url}
                        target="_blank"
                        rel="noreferrer"
                        className="company-pdf-icon"
                        title={doc.file_type}
                      >
                        PDF
                      </a>
                    ))
                  ) : (
                    <span>No documents</span>
                  )}
                </div>
              )}
            </div>

            <aside className="company-owner-card">
              <StatusRibbon value={status} className="company-status-ribbon" />

              <CompanyLogo
                logo={details.logo}
                name={details.name}
                className="owner-logo-mark"
              />

              {sideFields.map((field) => (
                <DetailField
                  key={field.label}
                  className="company-owner-field"
                  label={field.label}
                  value={field.value}
                />
              ))}

              {sideExtraContent}
            </aside>
          </div>
        </div>
      )}
    </DashboardSectionLayout>
  );
}
