import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CompanyDetailsView from "../../component/dash/companies/CompanyDetailsView";
import { getCompanyRequestDetails } from "../../../domain/requests/RequestsService";
import { showErrorToast } from "../../../config/toastService";

export default function CompanyRequestDetails() {
  const { id } = useParams();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDetails() {
      try {
        setLoading(true);
        const requestDetails = await getCompanyRequestDetails(id);
        setDetails(requestDetails);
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

  return (
    <CompanyDetailsView
      loading={loading}
      details={details}
      backTo="/dash/requests"
      sideTitle="Owner information"
      status={details?.requestStatus}
      country={details?.nationality || details?.type}
      mainFields={[
        { label: "Company name", value: details?.name },
        { label: "Address", value: details?.address },
        { label: "Sector", value: details?.sector },
        { label: "Commercial register", value: details?.commercialRegister },
      ]}
      pills={[
        { label: "Setup type", value: details?.setupPreference },
        { label: "Space required", value: `${details?.requestedArea || ""} m^2` },
      ]}
      description={details?.description}
      documents={details?.documents || []}
      sideFields={[
        { label: "Company name", value: details?.name },
        { label: "Owner name", value: details?.responsibleName },
        { label: "Job title", value: details?.jobTitle },
        { label: "Email", value: details?.email },
        { label: "Phone number", value: details?.phone },
        { label: "Payment status", value: details?.paymentStatus },
      ]}
    />
  );
}
