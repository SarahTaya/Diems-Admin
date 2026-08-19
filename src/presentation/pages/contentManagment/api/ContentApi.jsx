import { httpClient } from "../../../../data/http/Client";

const ENGLISH_REQUEST = {
  headers: {
    "Accept-Language": "en",
  },
};

export async function getProfileContentApi() {
  const response = await httpClient.get(
    "admin/content/profile-page",
    ENGLISH_REQUEST
  );
  return response.data;
}

export async function updateProfileContentApi(payload) {
  const response = await httpClient.post(
    "admin/content/exhibition-profile",
    payload,
    ENGLISH_REQUEST
  );
  return response.data;
}

export async function getVisitorContentApi() {
  const response = await httpClient.get(
    "admin/content/welcome-page",
    ENGLISH_REQUEST
  );
  return response.data;
}

export async function updateVisitorContentApi(formData) {
  const response = await httpClient.post(
    "admin/content/visitor-app-content",
    formData,
    ENGLISH_REQUEST
  );
  return response.data;
}

export async function getTransportationContentApi() {
  const response = await httpClient.get(
    "admin/content/transportation",
    ENGLISH_REQUEST
  );
  return response.data;
}

export async function getCompanyContentApi() {
  const response = await httpClient.get(
    "admin/content/company-content",
    ENGLISH_REQUEST
  );
  return response.data;
}

export async function updateCompanyContentApi(formData) {
  const response = await httpClient.post(
    "admin/content/global-settings",
    formData,
    ENGLISH_REQUEST
  );
  return response.data;
}

export async function updateTransportationLineApi(id, formData) {
  const response = await httpClient.post(
    `admin/content/transports/${id}`,
    formData,
    ENGLISH_REQUEST
  );
  return response.data;
}

export async function createTransportationLineApi(formData) {
  const response = await httpClient.post(
    "admin/content/transports",
    formData,
    ENGLISH_REQUEST
  );
  return response.data;
}

export async function deleteTransportationLineApi(id) {
  const response = await httpClient.delete(
    `admin/content/transports/${id}`,
    ENGLISH_REQUEST
  );
  return response.data;
}
