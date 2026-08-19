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

export function lineName(name) {
  if (name && typeof name === "object") return name.en || name.ar || "";
  return name || "";
}
