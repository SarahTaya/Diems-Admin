import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  getProfileContent,
  getVisitorContent,
  getTransportationContent,
  getCompanyContent,
  updateCompanyContent,
  createTransportationLine,
  deleteTransportationLine,
  updateProfileContent,
  updateTransportationLine,
  updateVisitorContent,
} from "../api/ContentService";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../../config/toastService";
import DashboardSectionLayout from "../../../component/dash/templates/RequestSection";
import ContentNavigation from "../components/shared/ContentNavigation";
import ContentSection from "../components/shared/ContentSection";
import ProfileSection from "../sections/profile/ProfileSection";
import VisitorSection from "../sections/visitor/VisitorSection";
import TransportationSection from "../sections/transportation/TransportationSection";
import CompanySection from "../sections/company/CompanySection";
import "../styles/contentManagement.css";

const CONTENT_SECTIONS = [
  { id: "exhibition-profile", label: "Exhibition Profile", description: "Main exhibition details and contact information." },
  { id: "visitor-application", label: "Visitor Application", description: "Visitor application content will appear here." },
  { id: "transportation", label: "Transportation", description: "Transportation content will appear here." },
  { id: "company", label: "Company", description: "Company website content will appear here." },
];

export default function ContentManagmet() {
  const [activeSection, setActiveSection] = useState(CONTENT_SECTIONS[0].id);
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [visitorContent, setVisitorContent] = useState(null);
  const [visitorLoading, setVisitorLoading] = useState(true);
  const [visitorSaving, setVisitorSaving] = useState(false);
  const [visitorError, setVisitorError] = useState("");
  const [transportation, setTransportation] = useState({ lines: [] });
  const [transportLoading, setTransportLoading] = useState(true);
  const [transportSaving, setTransportSaving] = useState(false);
  const [transportDeletingId, setTransportDeletingId] = useState(null);
  const [transportError, setTransportError] = useState("");
  const [companyContent, setCompanyContent] = useState(null);
  const [companyLoading, setCompanyLoading] = useState(true);
  const [companyError, setCompanyError] = useState("");
  const [companySaving, setCompanySaving] = useState(false);
  const pageRef = useRef(null);
  const sectionRefs = useRef({});

  async function fetchProfile() {
    setProfileLoading(true);
    setProfileError("");
    try {
      const content = await getProfileContent();
      setProfile(content);
    } catch (error) {
      console.error("Failed to load profile information:", error);
      const message = "Unable to load profile information.";
      setProfileError(message);
      showErrorToast(message);
    } finally {
      setProfileLoading(false);
    }
  }

  useEffect(() => {
    fetchProfile();
    fetchVisitorContent();
    fetchTransportation();
    fetchCompanyContent();
  }, []);

  async function fetchCompanyContent() {
    setCompanyLoading(true);
    setCompanyError("");
    try {
      setCompanyContent(await getCompanyContent());
    } catch (error) {
      console.error("Failed to load company content:", error);
      const message =
        error.response?.data?.message || "Unable to load company content.";
      setCompanyError(message);
      showErrorToast(message);
    } finally {
      setCompanyLoading(false);
    }
  }

  async function saveCompanyContent(fields) {
    setCompanySaving(true);
    try {
      const response = await updateCompanyContent(fields);
      showSuccessToast(response?.message || "Company content updated successfully.");
      await fetchCompanyContent();
      return true;
    } catch (error) {
      console.error("Failed to update company content:", error);
      showErrorToast(
        error.response?.data?.message || "Unable to update company content."
      );
      return false;
    } finally {
      setCompanySaving(false);
    }
  }

  async function fetchTransportation() {
    setTransportLoading(true);
    setTransportError("");
    try {
      setTransportation(await getTransportationContent());
    } catch (error) {
      console.error("Failed to load transportation content:", error);
      setTransportError("Unable to load transportation content.");
      showErrorToast("Unable to load transportation content.");
    } finally {
      setTransportLoading(false);
    }
  }

  async function fetchVisitorContent() {
    setVisitorLoading(true);
    setVisitorError("");
    try {
      setVisitorContent(await getVisitorContent());
    } catch (error) {
      console.error("Failed to load visitor application content:", error);
      setVisitorError("Unable to load visitor application content.");
      showErrorToast("Unable to load visitor application content.");
    } finally {
      setVisitorLoading(false);
    }
  }

  async function saveProfile(updatedProfile) {
    setProfileSaving(true);
    try {
      const response = await updateProfileContent(updatedProfile);
      showSuccessToast(response?.message || "Profile updated successfully.");
      await fetchProfile();
      return true;
    } catch (error) {
      console.error("Failed to update profile:", error);
      showErrorToast("Unable to save the profile. Please try again.");
      return false;
    } finally {
      setProfileSaving(false);
    }
  }

  async function saveVisitorContent(updatedContent) {
    setVisitorSaving(true);
    try {
      const response = await updateVisitorContent(updatedContent);
      showSuccessToast(response?.message || "Visitor content updated successfully.");
      await fetchVisitorContent();
      return true;
    } catch (error) {
      console.error("Failed to update visitor application content:", error);
      showErrorToast("Unable to save visitor content. Please try again.");
      return false;
    } finally {
      setVisitorSaving(false);
    }
  }

  async function saveTransportationLine(line) {
    setTransportSaving(true);
    try {
      const response = await updateTransportationLine(line);
      showSuccessToast(response?.message || "Transportation line updated successfully.");
      await fetchTransportation();
      return true;
    } catch (error) {
      console.error("Failed to update transportation line:", error);
      showErrorToast("Unable to update transportation line.");
      return false;
    } finally {
      setTransportSaving(false);
    }
  }

  async function addTransportationLine(line) {
    setTransportSaving(true);
    try {
      const response = await createTransportationLine(line);
      showSuccessToast(response?.message || "Transportation line added successfully.");
      await fetchTransportation();
      return true;
    } catch (error) {
      console.error("Failed to add transportation line:", error);
      showErrorToast(
        error.response?.data?.message || "Unable to add transportation line."
      );
      return false;
    } finally {
      setTransportSaving(false);
    }
  }

  async function removeTransportationLine(line) {
    if (!window.confirm(`Delete "${lineNameForConfirm(line.name)}"?`)) return;
    setTransportDeletingId(line.id);
    try {
      const response = await deleteTransportationLine(line.id);
      showSuccessToast(response?.message || "Transportation line deleted.");
      await fetchTransportation();
    } catch (error) {
      console.error("Failed to delete transportation line:", error);
      showErrorToast(
        error.response?.data?.message || "Unable to delete transportation line."
      );
    } finally {
      setTransportDeletingId(null);
    }
  }

  function lineNameForConfirm(name) {
    return typeof name === "object" ? name.en || name.ar : name;
  }

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  useEffect(() => {
    const container = pageRef.current;
    if (!container) return undefined;

    let animationFrame;

    const updateActiveSection = () => {
      animationFrame = undefined;

      if (container.scrollTop <= 1) {
        setActiveSection(CONTENT_SECTIONS[0].id);
        return;
      }

      const containerTop = container.getBoundingClientRect().top;
      const activationLine = containerTop + 90;
      let currentSection = CONTENT_SECTIONS[0].id;

      CONTENT_SECTIONS.forEach(({ id }) => {
        const section = sectionRefs.current[id];
        if (section && section.getBoundingClientRect().top <= activationLine) {
          currentSection = id;
        }
      });

      setActiveSection(currentSection);
    };

    const handleScroll = () => {
      if (animationFrame === undefined) {
        animationFrame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    container.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (animationFrame !== undefined) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  function scrollToSection(sectionId) {
    const container = pageRef.current;
    const target = sectionRefs.current[sectionId];

    if (!container || !target) return;

    setActiveSection(sectionId);
    const targetTop =
      target.getBoundingClientRect().top -
      container.getBoundingClientRect().top +
      container.scrollTop -
      82;

    container.scrollTo({
      top: targetTop,
      behavior: "smooth",
    });
  }

  return (
    <DashboardSectionLayout
      showContentPanel={false}
      title="Content Management"
      className="content-management-layout"
    >
      <div ref={pageRef} className="content-management-page">
        <ContentNavigation
          sections={CONTENT_SECTIONS}
          activeSection={activeSection}
          onSelect={scrollToSection}
        />

        <div className="content-management-sections">
          {CONTENT_SECTIONS.map((section, index) => (
            <ContentSection
              key={section.id}
              section={section}
              index={index}
              sectionRef={(element) => {
                sectionRefs.current[section.id] = element;
              }}
            >
              {section.id === "exhibition-profile" && (
                <ProfileSection
                  profile={profile}
                  loading={profileLoading}
                  error={profileError}
                  onRetry={fetchProfile}
                  saving={profileSaving}
                  onSave={saveProfile}
                />
              )}
              {section.id === "visitor-application" && (
                <VisitorSection
                  content={visitorContent}
                  loading={visitorLoading}
                  error={visitorError}
                  saving={visitorSaving}
                  onRetry={fetchVisitorContent}
                  onSave={saveVisitorContent}
                />
              )}
              {section.id === "transportation" && (
                <TransportationSection
                  content={transportation}
                  loading={transportLoading}
                  error={transportError}
                  saving={transportSaving}
                  deletingId={transportDeletingId}
                  onRetry={fetchTransportation}
                  onCreate={addTransportationLine}
                  onSave={saveTransportationLine}
                  onDelete={removeTransportationLine}
                />
              )}
              {section.id === "company" && (
                <CompanySection
                  content={companyContent}
                  loading={companyLoading}
                  error={companyError}
                  saving={companySaving}
                  onRetry={fetchCompanyContent}
                  onSave={saveCompanyContent}
                />
              )}
            </ContentSection>
          ))}
        </div>
      </div>
    </DashboardSectionLayout>
  );
}
