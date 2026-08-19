import { httpClient } from "../http/Client";

export async function getJoinedCompaniesApi({ search = "" } = {}) {
  const res = await httpClient.get("admin/joined-companies", {
    params: search ? { search } : {},
  });
  return res.data;
}

export async function getJoinedCompanyDetailsApi(id) {
  const res = await httpClient.get(`admin/joined-companies/${id}`);
  return res.data;
}

export async function getSuitableBoothsApi(joinedCompanyId) {
  const res = await httpClient.get(
    `admin/joined-companies/${joinedCompanyId}/booths`
  );
  return res.data;
}

export async function assignBoothApi({
  booth_id,
  company_id,
  company_request_id,
}) {
  const res = await httpClient.post("admin/assign-booth", {
    booth_id,
    company_id,
    company_request_id,
  });
  return res.data;
}
