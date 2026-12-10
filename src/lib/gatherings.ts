/**
 * Labels for the gathering list: day, local time and region names.
 * Built from the data in `content/gatherings.ts`, so a new city needs no new strings here.
 */
import type { Gathering, GatheringDay, GatheringRegion, TimeZoneAbbr } from "../content/gatherings";
import type { Lang, Localized } from "../i18n/types";

const WEEKDAY: Readonly<Record<GatheringDay, Localized>> = {
  "2026-12-10": { en: "Thu", zh: "周四" },
  "2026-12-12": { en: "Sat", zh: "周六" },
  "2026-12-13": { en: "Sun", zh: "周日" },
  "2026-12-15": { en: "Tue", zh: "周二" },
  "2026-12-19": { en: "Sat", zh: "周六" },
};

const MONTH_DAY: Readonly<Record<GatheringDay, Localized>> = {
  "2026-12-10": { en: "Dec 10", zh: "12月10日" },
  "2026-12-12": { en: "Dec 12", zh: "12月12日" },
  "2026-12-13": { en: "Dec 13", zh: "12月13日" },
  "2026-12-15": { en: "Dec 15", zh: "12月15日" },
  "2026-12-19": { en: "Dec 19", zh: "12月19日" },
};

const ZONE: Readonly<Record<TimeZoneAbbr, Localized>> = {
  ET: { en: "ET", zh: "东部时间" },
  CT: { en: "CT", zh: "中部时间" },
  MT: { en: "MT", zh: "山地时间" },
  PT: { en: "PT", zh: "太平洋时间" },
};

export const REGION_LABELS: Readonly<Record<GatheringRegion, Localized>> = {
  ny: { en: "New York", zh: "纽约" },
  northeast: { en: "Northeast", zh: "东北部" },
  south: { en: "South and Mid-Atlantic", zh: "南部与大西洋中部" },
  midwest: { en: "Midwest", zh: "中西部" },
  west: { en: "West", zh: "西部" },
};

/** "Sat, Dec 12" / "12月12日（周六）" */
export const formatDay = (day: GatheringDay, lang: Lang): string =>
  lang === "en" ? `${WEEKDAY[day].en}, ${MONTH_DAY[day].en}` : `${MONTH_DAY[day].zh}（${WEEKDAY[day].zh}）`;

const parseClock = (value: string): { h: number; m: number } => {
  const [h, m] = value.split(":");
  const hour = Number(h);
  const minute = Number(m ?? 0);
  if (!Number.isInteger(hour) || !Number.isInteger(minute)) throw new Error(`Invalid time "${value}"`);
  return { h: hour, m: minute };
};

const hour12 = (h: number): number => ((h + 11) % 12) + 1;
const minute = (m: number): string => String(m).padStart(2, "0");
const isAm = (h: number): boolean => h < 12;

/** "1:00 PM" / "下午1:00" */
const clock = (h: number, m: number, lang: Lang): string =>
  lang === "en"
    ? `${hour12(h)}:${minute(m)} ${isAm(h) ? "AM" : "PM"}`
    : `${isAm(h) ? "上午" : "下午"}${hour12(h)}:${minute(m)}`;

/** "1:00–4:00 PM ET" / "下午1:00–4:00（东部时间）" */
function formatTime(start: string, end: string | undefined, tz: TimeZoneAbbr | undefined, lang: Lang): string {
  const from = parseClock(start);
  const zone = tz === undefined ? "" : lang === "en" ? ` ${ZONE[tz].en}` : `（${ZONE[tz].zh}）`;

  if (end === undefined) return `${clock(from.h, from.m, lang)}${zone}`;

  const to = parseClock(end);
  const sameHalf = isAm(from.h) === isAm(to.h);
  if (lang === "zh") {
    const tail = sameHalf
      ? `${hour12(from.h)}:${minute(from.m)}–${hour12(to.h)}:${minute(to.m)}`
      : `${hour12(from.h)}:${minute(from.m)} 至 ${isAm(to.h) ? "上午" : "下午"}${hour12(to.h)}:${minute(to.m)}`;
    return `${isAm(from.h) ? "上午" : "下午"}${tail}${zone}`;
  }
  const tail = sameHalf
    ? `${hour12(from.h)}:${minute(from.m)}–${hour12(to.h)}:${minute(to.m)} ${isAm(from.h) ? "AM" : "PM"}`
    : `${hour12(from.h)}:${minute(from.m)} ${isAm(from.h) ? "AM" : "PM"}–${hour12(to.h)}:${minute(to.m)} ${isAm(to.h) ? "AM" : "PM"}`;
  return `${tail}${zone}`;
}

/**
 * One line for a city row: "Sat, Dec 12 · 1:00–4:00 PM ET".
 * A city with a venue but no time says so; a city with neither links to the directory.
 */
export const formatWhen = (g: Gathering, lang: Lang): string => {
  const day = formatDay(g.day, lang);
  // Chinese takes no spaces around the separator.
  const sep = lang === "en" ? " · " : "·";
  if (g.start !== undefined) return `${day}${sep}${formatTime(g.start, g.end, g.tz, lang)}`;
  const pending =
    g.venue === undefined
      ? { en: "details to be announced", zh: "详情待定" }
      : { en: "time to be announced", zh: "时间待定" };
  return `${day}${sep}${pending[lang]}`;
};
