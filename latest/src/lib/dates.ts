const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

/** Converts a human date such as "September 25, 2025" to "2025-09-25" (parser- and timezone-independent). */
export function toIsoDate(date: string): string {
  const match = date.trim().match(/^([A-Za-z]+)\s+(\d{1,2}),\s*(\d{4})$/);
  if (!match) return date;
  const month = MONTHS.indexOf(match[1].toLowerCase());
  if (month === -1) return date;
  return `${match[3]}-${String(month + 1).padStart(2, "0")}-${match[2].padStart(2, "0")}`;
}
