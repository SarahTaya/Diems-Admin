import {
  assignBoothApi,
  getJoinedCompaniesApi,
  getJoinedCompanyDetailsApi,
  getSuitableBoothsApi,
} from "../../data/companies/CompaniesApi";

function mapJoinedCompany(item) {
  return {
    id: item.id,
    name: item.name,
    logo: item.logo,
    sectorName: item.sector_name,
    status: Boolean(item.is_active),
  };
}

export async function getJoinedCompanies({ search = "" } = {}) {
  const data = await getJoinedCompaniesApi({ search });
  const items = data?.data || [];

  return items.map(mapJoinedCompany);
}

function mapJoinedCompanyDetails(item) {
  const companyInfo = item?.company_info || {};
  const requestDetails = item?.requests_details || [];
  const assignmentRequest =
    requestDetails.find((request) => {
      const status = String(
        request.status || request.request_status || ""
      ).toLowerCase();

      return ["approved", "accepted", "joined"].includes(status);
    }) || requestDetails[0];

  return {
    id: companyInfo.id,
    name: companyInfo.name,
    logo: companyInfo.logo,
    status: companyInfo.is_active ? "active" : "inactive",
    sector: companyInfo.sector_name,
    bio: companyInfo.bio,
    nationality: companyInfo.nationality,
    address: companyInfo.address,
    anotherInfo: companyInfo.another_info,
    documents: companyInfo.documents || [],
    requestDetails,
    companyRequestId:
      assignmentRequest?.company_request_id ||
      assignmentRequest?.request_id ||
      assignmentRequest?.id ||
      null,
  };
}

export async function getJoinedCompanyDetails(id) {
  const data = await getJoinedCompanyDetailsApi(id);
  return mapJoinedCompanyDetails(data?.data);
}

export async function getSuitableBooths(joinedCompanyId) {
  const response = await getSuitableBoothsApi(joinedCompanyId);
  const booths = response?.data || [];

  return booths.map((booth) => ({
    id: booth.id,
    name: booth.booth_number,
    area: booth.size_sqm,
  }));
}

export async function assignBooth({
  booth_id,
  company_id,
  company_request_id,
}) {
  await assignBoothApi({ booth_id, company_id, company_request_id });
  return booth_id;
}
