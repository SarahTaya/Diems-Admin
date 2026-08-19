import { useState } from "react";
import {
  FiBarChart2,
  FiGrid,
  FiHome,
  FiMap,
  FiStar,
  FiUserCheck,
  FiEdit2,
  FiSave,
  FiX,
} from "react-icons/fi";
import CompanyHomePage from "./CompanyHomePage";
import CompanyAboutPage from "./CompanyAboutPage";
import CompanyStatisticsPage from "./CompanyStatisticsPage";
import CompanyBenefitsPage from "./CompanyBenefitsPage";
import CompanyBoothsPage from "./CompanyBoothsPage";
import CompanyMapPage from "./CompanyMapPage";
import CompanyRegistrationPage from "./CompanyRegistrationPage";
import ContentState from "../../components/shared/ContentState";

const COMPANY_SECTIONS = [
  {
    id: "home",
    label: "Home Page",
    icon: FiHome,
    description: "Manage the company website hero and home page content.",
  },
  {
    id: "about",
    label: "About",
    icon: FiBarChart2,
    description: "Manage the company website about section.",
  },
  {
    id: "statistics",
    label: "Statistics & Video",
    icon: FiBarChart2,
    description: "Manage exhibition statistics and the experience video.",
  },
  {
    id: "why-participate",
    label: "Why Participate?",
    icon: FiStar,
    description: "Manage the reasons and benefits of participating.",
  },
  {
    id: "booth-types",
    label: "Booth Types",
    icon: FiGrid,
    description: "Manage the available booth types and their details.",
  },
  {
    id: "exhibition-map",
    label: "Exhibition Map",
    icon: FiMap,
    description: "Manage the exhibition map and location information.",
  },
  {
    id: "registration-terms",
    label: "Registration Terms",
    icon: FiUserCheck,
    description: "Manage company registration terms and requirements.",
  },
];

function withoutField(value, field) {
  return Object.fromEntries(
    Object.entries(value || {}).filter(([key]) => key !== field)
  );
}

function sectionPayload(section, draft, files) {
  const heroFields = withoutField(draft.hero, "hero_image");
  const aboutFields = withoutField(draft.about, "about_image");
  const statsFields = withoutField(draft.stats, "stats_image");
  const payloads = {
    home: { ...heroFields, ...(files.hero_image && { hero_image: files.hero_image }) },
    about: { ...aboutFields, ...(files.about_image && { about_image: files.about_image }) },
    statistics: {
      ...statsFields,
      experience_video_url: draft.experience?.experience_video_url || "",
      ...(files.stats_image && { stats_image: files.stats_image }),
    },
    "why-participate": {
      cp_why_participate_title: draft.cp_benefits?.cp_why_participate_title || "",
      cp_benefits_list: draft.cp_benefits?.cp_benefits_list || [],
    },
    "booth-types": {
      cp_booths_selection_title: draft.cp_booths?.cp_booths_selection_title || "",
      cp_booths_list: (draft.cp_booths?.cp_booths_list || []).map((booth) => ({
        ...booth,
        features: (booth.features || [])
          .map((feature) => feature.trim())
          .filter(Boolean),
      })),
    },
    "exhibition-map": {
      cp_fairgrounds_plan_title: draft.cp_map?.cp_fairgrounds_plan_title || "",
      ...(files.cp_fairgrounds_plan_image && {
        cp_fairgrounds_plan_image: files.cp_fairgrounds_plan_image,
      }),
    },
    "registration-terms": {
      cp_registration_terms: draft.cp_registration?.cp_registration_terms || [],
    },
  };
  return payloads[section];
}

export default function CompanySection({ content, loading, error, saving, onRetry, onSave }) {
  const [activeSection, setActiveSection] = useState(COMPANY_SECTIONS[0].id);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(null);
  const [files, setFiles] = useState({});
  const selectedSection = COMPANY_SECTIONS.find(
    (section) => section.id === activeSection
  );
  const SelectedIcon = selectedSection.icon;

  if (loading) {
    return <ContentState loading message="Loading company content..." />;
  }

  if (error) {
    return <ContentState message={error} onRetry={onRetry} />;
  }

  function startEditing() {
    setDraft(structuredClone(content));
    setFiles({});
    setEditing(true);
  }

  function cancelEditing() {
    setDraft(null);
    setFiles({});
    setEditing(false);
  }

  async function saveChanges() {
    if (await onSave(sectionPayload(activeSection, draft, files))) {
      cancelEditing();
    }
  }

  function selectSection(sectionId) {
    if (editing) cancelEditing();
    setActiveSection(sectionId);
  }

  function changeSection(section, value) {
    setDraft((current) => ({ ...current, [section]: value }));
  }

  return (
    <div className="company-content">
      <div className="company-tabs" role="tablist" aria-label="Company content sections">
        {COMPANY_SECTIONS.map((section) => {
          const Icon = section.icon;
          const isActive = section.id === activeSection;

          return (
            <button
              key={section.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={isActive ? "active" : ""}
              onClick={() => selectSection(section.id)}
            >
              <Icon />
              <span>{section.label}</span>
            </button>
          );
        })}
      </div>

      <div
        className="company-tab-panel"
        role="tabpanel"
        aria-label={selectedSection.label}
      >
        <div className="company-tab-heading">
          <span>
            <SelectedIcon />
          </span>
          <div>
            <h3>{selectedSection.label}</h3>
            <p>{selectedSection.description}</p>
          </div>
          <div className="company-edit-actions">
            {editing ? (
              <>
                <button type="button" className="cancel" onClick={cancelEditing} disabled={saving}><FiX /> Cancel</button>
                <button type="button" onClick={saveChanges} disabled={saving}><FiSave /> {saving ? "Saving..." : "Save"}</button>
              </>
            ) : (
              <button type="button" onClick={startEditing}><FiEdit2 /> Edit</button>
            )}
          </div>
        </div>

        {activeSection === "home" && (
          <CompanyHomePage hero={editing ? draft.hero : content?.hero} editing={editing} onChange={(value) => changeSection("hero", value)} selectedFile={files.hero_image} onFileChange={(file) => setFiles((current) => ({ ...current, hero_image: file }))} />
        )}
        {activeSection === "about" && (
          <CompanyAboutPage about={editing ? draft.about : content?.about} editing={editing} onChange={(value) => changeSection("about", value)} selectedFile={files.about_image} onFileChange={(file) => setFiles((current) => ({ ...current, about_image: file }))} />
        )}
        {activeSection === "statistics" && (
          <CompanyStatisticsPage
            stats={editing ? draft.stats : content?.stats}
            experience={editing ? draft.experience : content?.experience}
            editing={editing}
            onStatsChange={(value) => changeSection("stats", value)}
            onExperienceChange={(value) => changeSection("experience", value)}
            selectedFile={files.stats_image}
            onFileChange={(file) => setFiles((current) => ({ ...current, stats_image: file }))}
          />
        )}
        {activeSection === "why-participate" && (
          <CompanyBenefitsPage benefits={editing ? draft.cp_benefits : content?.cp_benefits} editing={editing} onChange={(value) => changeSection("cp_benefits", value)} />
        )}
        {activeSection === "booth-types" && (
          <CompanyBoothsPage booths={editing ? draft.cp_booths : content?.cp_booths} editing={editing} onChange={(value) => changeSection("cp_booths", value)} />
        )}
        {activeSection === "exhibition-map" && (
          <CompanyMapPage map={editing ? draft.cp_map : content?.cp_map} editing={editing} onChange={(value) => changeSection("cp_map", value)} selectedFile={files.cp_fairgrounds_plan_image} onFileChange={(file) => setFiles((current) => ({ ...current, cp_fairgrounds_plan_image: file }))} />
        )}
        {activeSection === "registration-terms" && (
          <CompanyRegistrationPage registration={editing ? draft.cp_registration : content?.cp_registration} editing={editing} onChange={(value) => changeSection("cp_registration", value)} />
        )}
        {![
          "home",
          "about",
          "statistics",
          "why-participate",
          "booth-types",
          "exhibition-map",
          "registration-terms",
        ].includes(activeSection) && (
          <div className="company-empty-state">
            <p>{selectedSection.label} content will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
