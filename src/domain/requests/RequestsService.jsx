import {
  getCompanyRequestDetailsApi,
  getCompanyRequestsApi,
  getEventRequestDetailsApi,
  getEventRequestsApi,
  updateCompanyRequestStatusApi,
  updateEventRequestStatusApi,
} from "../../data/requests/RequestsApi";

export async function getCompanyRequests(filters = {}) {
  const params = {};

  if (filters.requestStatus && filters.requestStatus !== "all") {
    params.request_status = filters.requestStatus;
  }

  if (filters.paymentStatus && filters.paymentStatus !== "all") {
    params.payment_status = filters.paymentStatus;
  }

  if (filters.date) {
    params.date = filters.date;
  }

  if (filters.search?.trim()) {
    params.search = filters.search.trim();
  }

  if (filters.page) {
    params.page = filters.page;
  }

  const data = await getCompanyRequestsApi(params);
  const items = data?.data?.items || [];

  return {
    items: items.map((item) => ({
      id: item.id,
      name: item.company_name,
      sector: item.sector,
      status: item.request_status,
      paymentStatus: item.payment_status,
      date: item.request_date,
    })),
    pagination: data?.data?.pagination || {
      current_page: 1,
      last_page: 1,
      total: items.length,
    },
  };
}

export async function getEventRequests(filters = {}) {
  const params = {};

  if (filters.requestStatus && filters.requestStatus !== "all") {
    params.request_status = filters.requestStatus;
  }

  if (filters.paymentStatus && filters.paymentStatus !== "all") {
    params.payment_status = filters.paymentStatus;
  }

  if (filters.date) {
    params.date = filters.date;
  }

  if (filters.search?.trim()) {
    params.search = filters.search.trim();
  }

  if (filters.page) {
    params.page = filters.page;
  }

  const data = await getEventRequestsApi(params);
  const items = data?.data?.items || [];

  return {
    items: items.map((item) => ({
      id: item.id,
      hallId:
        item.hall_id ??
        item.location?.hall_id ??
        item.location?.id ??
        item.hall?.id,
      name: item.event_title,
      // description: item.event_description,
      category: item.location?.sector_name,
      status: item.status?.request_status,
      paymentStatus: item.status?.payment_status,
      date: item.requested_at,
    })),
    pagination: data?.data?.pagination || {
      current_page: 1,
      last_page: 1,
      total: items.length,
    },
  };
}

export async function getCompanyRequestDetails(id) {
  const response = await getCompanyRequestDetailsApi(id);
  const item = response?.data;

  return {
    id: item?.id,
    type: item?.foreign_local,
    name: item?.company_name,
    nationality: item?.nationality,
    address: item?.address,
    description: item?.company_description,
    responsibleName: item?.responsible_name,
    jobTitle: item?.job_title,
    email: item?.email,
    phone: item?.phone,
    commercialRegister: item?.commercial_register,
    sector: item?.sector,
    requestedArea: item?.requested_area,
    setupPreference: item?.setup_preference,
    termsAcceptedAt: item?.terms_accepted_at,
    requestStatus: item?.request_status,
    paymentStatus: item?.payment_status,
    requestedAt: item?.requested_at,
    documents: item?.documents || [],
  };
}

export async function getEventRequestDetails(id) {
  const response = await getEventRequestDetailsApi(id);
  const item = response?.data;

  return {
    id: item?.id,
    eventId: item?.event_id ?? item?.event?.id ?? item?.id,
    hallId:
      item?.hall_id ??
      item?.location?.hall_id ??
      item?.location?.id ??
      item?.hall?.id,
    title: item?.event_title,
    description: item?.event_description,
    expectedAttendance: item?.expected_attendance,
    equipmentNeeded: item?.equipment_needed,
    isSpecial: item?.is_special,
    image: item?.image,
    organizer: item?.organizer,
    requestStatus: item?.status?.request_status,
    paymentStatus: item?.status?.payment_status,
    financials: item?.financials,
    timing: item?.timing,
    location: item?.location,
    requestedAt: item?.requested_at,
  };
}

export async function updateCompanyRequestStatus(requestId, status, adminNotes) {
  const response = await updateCompanyRequestStatusApi({
    requestId,
    status,
    adminNotes,
  });

  return {
    message: response?.message,
    status,
  };
}

export async function updateEventRequestStatus(requestId, status) {
  const response = await updateEventRequestStatusApi({
    requestId,
    status,
  });

  return {
    message: response?.message,
    status,
  };
}
