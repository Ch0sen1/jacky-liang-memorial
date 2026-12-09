import type { Entry } from "../content/types";
import { daysBetween, dayKey, isUpcoming, type ContentDate } from "./dates";

export const sortNewestFirst = <T extends Pick<Entry, "date">>(entries: readonly T[]): T[] =>
  [...entries].sort((a, b) => dayKey(b.date).localeCompare(dayKey(a.date)));

export interface DayGroup<T> {
  day: ContentDate;
  entries: T[];
}

/** Group entries by date, oldest day first (for the date strip). */
export function groupByDay<T extends Pick<Entry, "date">>(entries: readonly T[]): DayGroup<T>[] {
  const days = new Map<ContentDate, T[]>();
  for (const e of entries) days.set(e.date, [...(days.get(e.date) ?? []), e]);
  return [...days.entries()]
    .sort(([a], [b]) => dayKey(a).localeCompare(dayKey(b)))
    .map(([day, group]) => ({ day, entries: group }));
}

/** Horizontal position (0–100%) of a day on the date strip, clamped to the range. */
export function stripPosition(day: string, range: { start: string; end: string }): number {
  const span = daysBetween(range.start, range.end);
  const pct = (daysBetween(range.start, dayKey(day)) / span) * 100;
  return Math.round(Math.min(100, Math.max(0, pct)) * 100) / 100;
}

export type TimelineRow<T> = { type: "entry"; entry: T; upcoming: boolean } | { type: "today" };

/** Newest-first rows with the "today" marker between upcoming and past entries. */
export function buildRows<T extends Pick<Entry, "date">>(entries: readonly T[], today: string): TimelineRow<T>[] {
  const rows: TimelineRow<T>[] = [];
  let placed = false;
  for (const entry of sortNewestFirst(entries)) {
    const upcoming = isUpcoming(entry.date, today);
    if (!upcoming && !placed) {
      rows.push({ type: "today" });
      placed = true;
    }
    rows.push({ type: "entry", entry, upcoming });
  }
  if (!placed) rows.push({ type: "today" });
  return rows;
}
