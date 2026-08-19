import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CompanyDetailsView from "../../component/dash/companies/CompanyDetailsView";
import BoothAssignmentModal from "../../component/dash/companies/BoothAssignmentModal";
import { DetailField } from "../../component/dash/requests/RequestDetailShared";
import {
  assignBooth,
  getJoinedCompanyDetails,
  getSuitableBooths,
} from "../../../domain/companies/CompaniesService";
import {
  showErrorToast,
  showSuccessToast,
} from "../../../config/toastService";

const additionalInfoLabels = {
  foreign_local: "Foreign / local",
  responsible_person: "Responsible person",
  job_title: "Job title",
  email: "Email",
  phone: "Phone",
  commercial_register: "Commercial register",
};

export default function JoinedCompanyDetails() {
  const { id } = useParams();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBoothModal, setShowBoothModal] = useState(false);
  const [booths, setBooths] = useState([]);
  const [boothsLoading, setBoothsLoading] = useState(false);
  const [selectedBoothId, setSelectedBoothId] = useState(null);
  const [assigningBooth, setAssigningBooth] = useState(false);

  useEffect(() => {
    async function fetchDetails() {
      try {
        setLoading(true);
        const companyDetails = await getJoinedCompanyDetails(id);
        setDetails(companyDetails);
      } catch (err) {
        showErrorToast(
          err.response?.data?.message || "Failed to fetch company details"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [id]);

  async function openBoothModal() {
    setShowBoothModal(true);
    setSelectedBoothId(null);
    setBoothsLoading(true);

    try {
      const suitableBooths = await getSuitableBooths(id);
      setBooths(suitableBooths);
    } catch (err) {
      setBooths([]);
      showErrorToast(
        err.response?.data?.message || "Failed to fetch suitable booths"
      );
    } finally {
      setBoothsLoading(false);
    }
  }

  function closeBoothModal() {
    if (assigningBooth) return;

    setShowBoothModal(false);
    setSelectedBoothId(null);
  }

  async function handleAssignBooth() {
    if (!selectedBoothId) {
      showErrorToast("Select a booth first");
      return;
    }

    if (!details?.id || !details?.companyRequestId) {
      showErrorToast("Company assignment information is missing");
      return;
    }

    try {
      setAssigningBooth(true);
      await assignBooth({
        booth_id: selectedBoothId,
        company_id: details.id,
        company_request_id: details.companyRequestId,
      });
      showSuccessToast("Booth assigned successfully");
      setShowBoothModal(false);
      setSelectedBoothId(null);
    } catch (err) {
      showErrorToast(err.response?.data?.message || "Failed to assign booth");
    } finally {
      setAssigningBooth(false);
    }
  }

  return (
    <>
      <CompanyDetailsView
      loading={loading}
      details={details}
      backTo="/dash/companies"
      sideTitle="Request details"
      status={details?.status}
      country={details?.nationality}
      mainFields={[
        { label: "Company name", value: details?.name },
        { label: "Address", value: details?.address },
        { label: "Sector", value: details?.sector },
        { label: "Status", value: details?.status },
      ]}
      pills={[
        { label: "Joined", value: details?.status },
        { label: "Sector", value: details?.sector },
      ]}
      description={details?.bio}
      documents={details?.documents}
      extraMainContent={
        <>
          {details?.anotherInfo && (
            <div>
              <h3>Additional information</h3>
              <div className="company-main-fields">
                {Object.entries(details.anotherInfo).map(([key, value]) => (
                  <DetailField
                    key={key}
                    className="company-detail-field"
                    label={additionalInfoLabels[key] || key}
                    value={value}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="company-booth-assignment">
            <h3>Booth assignment</h3>
            <button type="button" onClick={openBoothModal}>
              Assign Booth
            </button>
          </div>
        </>
      }
      sideFields={[
        { label: "Company name", value: details?.name },
        { label: "Sector", value: details?.sector },
        { label: "Nationality", value: details?.nationality },
        { label: "Address", value: details?.address },
      ]}
      sideExtraContent={
        <div className="joined-company-requests">
          {details?.requestDetails?.length > 0 ? (
            details.requestDetails.map((request, index) => (
              <DetailField
                key={request.id || index}
                className="company-owner-field"
                label={`Request ${index + 1}`}
                value={request.status || request.request_status}
              />
            ))
          ) : (
            <span>No request details</span>
          )}
        </div>
      }
      />

      {showBoothModal && (
        <BoothAssignmentModal
          booths={booths}
          loading={boothsLoading}
          assigning={assigningBooth}
          selectedBoothId={selectedBoothId}
          onSelect={setSelectedBoothId}
          onClose={closeBoothModal}
          onAssign={handleAssignBooth}
        />
      )}
    </>
  );
}
