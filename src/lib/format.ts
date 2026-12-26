import type { ISODate } from "@/types";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** "2022-03" -> "Mar 2022", "2022" -> "2022" */
export function formatDate(date: ISODate): string {
  const [year, month] = date.split("-");
  if (!month) return year;
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** formatRange("2021-06", null) -> "Jun 2021 - Present" */
export function formatRange(start: ISODate, end: ISODate | null): string {
  return `${formatDate(start)} - ${end ? formatDate(end) : "Present"}`;
}

/** Whole years since the career start year, or null if unknown */
export function yearsSince(startYear: number | null): number | null {
  if (startYear === null) return null;
  return Math.max(0, new Date().getFullYear() - startYear);
}
