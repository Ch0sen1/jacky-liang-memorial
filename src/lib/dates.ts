/**
 * Date helpers shared by the build (Astro components) and the browser scripts.
 * Content dates are either a full day ("2026-12-05") or a bare year ("2022").
 */
import type { Lang } from "../i18n/types";

export type ContentDate = string;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const YEAR_ONLY = /^\d{4}$/;
const FULL_DAY = /^(\d{4})-(\d{2})-(\d{2})$/;

export const isYearOnly = (d: ContentDate): boolean => YEAR_ONLY.test(d);

interface Parts {
  y: number;
  m: number;
  d: number;
}

export function parseDate(value: ContentDate): Parts {
  if (isYearOnly(value)) return { y: Number(value), m: 1, d: 1 };
  const match = FULL_DAY.exec(value);
  if (!match) throw new Error(`Invalid content date "${value}" (expected YYYY or YYYY-MM-DD)`);
  return { y: Number(match[1]), m: Number(match[2]), d: Number(match[3]) };
}

/** Sortable key: "2022" becomes "2022-01-01". */
export const dayKey = (value: ContentDate): string => (isYearOnly(value) ? `${value}-01-01` : value);

const pad = (n: number): string => String(n).padStart(2, "0");

/** The visitor's (or build machine's) local calendar day as YYYY-MM-DD. */
export const localToday = (now: Date = new Date()): string =>
  `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;

export const isUpcoming = (value: ContentDate, today: string): boolean => dayKey(value) > today;

/** "Dec 5, 2026" / "2026年12月5日" */
export const formatYMD = (y: number, m: number, d: number, lang: Lang): string =>
  lang === "en" ? `${MONTHS[m - 1]} ${d}, ${y}` : `${y}年${m}月${d}日`;

/** Short label for the timeline row: "Dec 5" / "12月5日" (or the bare year). */
export function formatShort(value: ContentDate, lang: Lang): string {
  if (isYearOnly(value)) return lang === "en" ? value : `${value}年`;
  const { m, d } = parseDate(value);
  return lang === "en" ? `${MONTHS[m - 1]} ${d}` : `${m}月${d}日`;
}

/** Long label: "Dec 5, 2026" / "2026年12月5日" (or the bare year). */
export function formatLong(value: ContentDate, lang: Lang): string {
  if (isYearOnly(value)) return lang === "en" ? value : `${value}年`;
  const { y, m, d } = parseDate(value);
  return formatYMD(y, m, d, lang);
}

/** Whole days between two YYYY-MM-DD dates (UTC, so DST never shifts the result). */
export function daysBetween(from: string, to: string): number {
  const a = parseDate(from);
  const b = parseDate(to);
  return (Date.UTC(b.y, b.m - 1, b.d) - Date.UTC(a.y, a.m - 1, a.d)) / 86_400_000;
}
