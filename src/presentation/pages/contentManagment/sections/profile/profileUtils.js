export const EMPTY_VALUE = "Not available";

export function valueText(value) {
  if (value && typeof value === "object") return value.en || value.ar || "";
  return value || "";
}

export function dateInputValue(value) {
  if (!value) return "";
  const cleanValue = String(value).slice(0, 10);
  if (/^\d{4}-\d{2}-\d{2}$/.test(cleanValue)) return cleanValue;
  const match = cleanValue.match(/^(\d{2})[-/](\d{2})[-/](\d{4})$/);
  return match ? `${match[3]}-${match[2]}-${match[1]}` : "";
}

export function timeInputValue(value) {
  if (!value) return "";
  const cleanValue = String(value).trim();
  const twentyFourHour = cleanValue.match(/^([01]?\d|2[0-3]):([0-5]\d)/);
  if (twentyFourHour) {
    return `${twentyFourHour[1].padStart(2, "0")}:${twentyFourHour[2]}`;
  }
  const twelveHour = cleanValue.match(/^(\d{1,2})(?::([0-5]\d))?\s*(AM|PM)$/i);
  if (!twelveHour) return "";
  let hours = Number(twelveHour[1]) % 12;
  if (twelveHour[3].toUpperCase() === "PM") hours += 12;
  return `${String(hours).padStart(2, "0")}:${twelveHour[2] || "00"}`;
}

export function displayDate(value) {
  const date = dateInputValue(value);
  if (!date) return EMPTY_VALUE;
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
}

export function displayTime(value) {
  const normalizedTime = timeInputValue(value);
  if (!normalizedTime) return EMPTY_VALUE;
  const [hours, minutes] = normalizedTime.split(":");
  const hour = Number(hours);
  return `${hour % 12 || 12}:${minutes} ${hour >= 12 ? "PM" : "AM"}`;
}
