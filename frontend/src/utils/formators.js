export const formatHeader = (isoDateStr) => {
  if (!isoDateStr) return "";
  // Support both ISO and YYYY-MM-DD formats
  let date;
  if (isoDateStr.includes("T")) {
    date = new Date(isoDateStr);
  } else {
    // Fallback for YYYY-MM-DD
    const dateParts = isoDateStr.split("-");
    date = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
  }
  if (isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

export const formatTimer = (time) => {
  const date = new Date(time);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

export function formatPhoneNumber(value) {
  const digits = value.replace(/\D/g, "");
  const match = digits.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
  if (!match) return "";
  let formatted = "";
  if (match[1]) formatted += `(${match[1]}`;
  if (match[1].length === 3) formatted += ") ";
  if (match[2]) formatted += match[2];
  if (match[2].length === 3) formatted += "-";
  if (match[3]) formatted += match[3];
  return formatted;
}

export function formatPhoneNumberNew(value) {
  const cleaned = ("" + value).replace(/\D/g, "");
  const match = cleaned.match(/^(\d{0,3})(\d{0,3})(\d{0,4})$/);
  if (!match) return value;
  let formatted = "";
  if (match[1]) formatted = `(${match[1]}`;
  if (match[2]) formatted += match[2] ? `) ${match[2]}` : "";
  if (match[3]) formatted += match[3] ? `-${match[3]}` : "";
  return formatted;
}
