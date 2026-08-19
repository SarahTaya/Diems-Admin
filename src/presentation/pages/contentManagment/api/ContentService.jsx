import {
  getProfileContentApi,
  getVisitorContentApi,
  updateProfileContentApi,
  updateVisitorContentApi,
  createTransportationLineApi,
  deleteTransportationLineApi,
  getCompanyContentApi,
  getTransportationContentApi,
  updateTransportationLineApi,
  updateCompanyContentApi,
} from "./ContentApi";

export async function getProfileContent() {
  const response = await getProfileContentApi();
  const data = response?.data ?? response;

  if (!data) return null;
  if (data.dates && data.working_hours && data.contact && data.social) {
    return data;
  }

  return {
    ...data,
    dates: {
      start: data.start_date,
      end: data.end_date,
    },
    working_hours: {
      open: data.open_time,
      close: data.close_time,
    },
    contact: {
      email: data.contact_email,
      phone: data.contact_phone,
      emergency_phone: data.emergency_phone,
    },
    social: {
      facebook: data.facebook_url,
      instagram: data.instagram_url,
      x: data.x_url,
    },
  };
}

export async function updateProfileContent(profile) {
  const payload = {
    name: typeof profile.name === "object" ? profile.name.en : profile.name,
    session: profile.session,
    address:
      typeof profile.address === "object" ? profile.address.en : profile.address,
    bio: typeof profile.bio === "object" ? profile.bio.en : profile.bio,
    start_date: profile.dates.start,
    end_date: profile.dates.end,
    open_time: profile.working_hours.open,
    close_time: profile.working_hours.close,
    contact_email: profile.contact.email,
    contact_phone: profile.contact.phone,
    emergency_phone: profile.contact.emergency_phone,
    instagram_url: profile.social.instagram,
    facebook_url: profile.social.facebook,
    x_url: profile.social.x,
  };

  return updateProfileContentApi(payload);
}

export async function getVisitorContent() {
  const response = await getVisitorContentApi();
  return response?.data ?? response ?? null;
}

export async function updateVisitorContent({ title, logoFile, videoFile }) {
  const formData = new FormData();
  formData.append("title", title.trim());

  if (logoFile) formData.append("syria_logo", logoFile);
  if (videoFile) formData.append("welcome_video", videoFile);

  return updateVisitorContentApi(formData);
}

export async function getTransportationContent() {
  const response = await getTransportationContentApi();
  const data = response?.data ?? response;

  return {
    intervalMinutes: data?.interval_minutes ?? "",
    openTime: data?.open_time ?? "",
    closeTime: data?.close_time ?? "",
    lines: data?.lines ?? [],
  };
}

export async function getCompanyContent() {
  const response = await getCompanyContentApi();
  return response?.data ?? response ?? null;
}

export async function updateCompanyContent(fields) {
  const formData = new FormData();

  Object.entries(fields).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        if (item && typeof item === "object") {
          Object.entries(item).forEach(([itemKey, itemValue]) => {
            if (Array.isArray(itemValue)) {
              itemValue.forEach((feature, featureIndex) => {
                formData.append(
                  `${key}[${index}][${itemKey}][${featureIndex}]`,
                  feature
                );
              });
            } else {
              formData.append(`${key}[${index}][${itemKey}]`, itemValue ?? "");
            }
          });
        } else {
          formData.append(`${key}[${index}]`, item);
        }
      });
      return;
    }

    formData.append(key, value);
  });

  return updateCompanyContentApi(formData);
}

export async function updateTransportationLine(line) {
  const formData = transportationLineFormData(line);
  return updateTransportationLineApi(line.id, formData);
}

export async function createTransportationLine(line) {
  const formData = transportationLineFormData(line);
  return createTransportationLineApi(formData);
}

function transportationLineFormData(line) {
  const formData = new FormData();
  formData.append("transport_interval_minutes", line.intervalMinutes);
  formData.append("transport_start_time", line.startTime);
  formData.append("transport_end_time", line.endTime);
  formData.append("name", line.name.trim());
  formData.append("google_maps_url", line.googleMapsUrl.trim());
  if (line.imageFile) formData.append("image", line.imageFile);

  return formData;
}

export async function deleteTransportationLine(id) {
  return deleteTransportationLineApi(id);
}
