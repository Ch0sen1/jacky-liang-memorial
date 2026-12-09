/**
 * The gathering list is the part of the page most likely to go stale or wrong,
 * so every row is checked here: a link, a name in both languages, and a time that
 * makes sense (an end without a start, or a start without a zone, is a bug).
 */
import { describe, expect, it } from "vitest";
import { GATHERINGS, REGIONS, UCA_DIRECTORY_URL } from "../src/content/gatherings";
import { formatDay, formatWhen } from "../src/lib/gatherings";
import { parseDate } from "../src/lib/dates";

const byId = (id: string) => {
  const found = GATHERINGS.find((g) => g.id === id);
  if (found === undefined) throw new Error(`No gathering "${id}"`);
  return found;
};

describe("gatherings", () => {
  it("have unique kebab-case ids", () => {
    const ids = GATHERINGS.map((g) => g.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("lists enough cities to be worth a section", () => {
    expect(GATHERINGS.length).toBeGreaterThanOrEqual(25);
    expect(new Set(GATHERINGS.map((g) => g.day)).size).toBeGreaterThanOrEqual(2);
  });

  it.each(GATHERINGS.map((g) => [g.id, g] as const))("%s is well formed", (_, g) => {
    expect(() => parseDate(g.day)).not.toThrow();
    expect(REGIONS).toContain(g.region);
    expect(g.url).toMatch(/^https:\/\//);
    for (const lang of ["en", "zh"] as const) {
      expect(g.city[lang].trim(), `city.${lang}`).not.toBe("");
      if (g.venue !== undefined) expect(g.venue[lang].trim(), `venue.${lang}`).not.toBe("");
      if (g.note !== undefined) expect(g.note[lang].trim(), `note.${lang}`).not.toBe("");
    }
  });

  it("never has a half-specified time", () => {
    for (const g of GATHERINGS) {
      if (g.end !== undefined) expect(g.start, `${g.id}: end without start`).toBeDefined();
      if (g.start !== undefined) {
        expect(g.tz, `${g.id}: start without a time zone`).toBeDefined();
        for (const t of [g.start, g.end].filter((v): v is string => v !== undefined)) {
          expect(t).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/);
        }
      }
    }
  });

  it("sends every city somewhere better than the homepage", () => {
    // Either its own registration page or the directory that the organizer keeps updated.
    for (const g of GATHERINGS) {
      expect(g.url === UCA_DIRECTORY_URL || g.url.includes("://"), g.id).toBe(true);
      expect(g.url).not.toMatch(/ucausa\.org\/?$/);
    }
  });

  it("uses 梁杰财 in the Chinese names", () => {
    const zh = GATHERINGS.flatMap((g) => [g.city.zh, g.venue?.zh ?? "", g.note?.zh ?? ""]);
    expect(zh.filter((s) => s.includes("杰才"))).toEqual([]);
  });
});

describe("gathering labels", () => {
  it("spells the day out for both languages", () => {
    expect(formatDay("2026-12-12", "en")).toBe("Sat, Dec 12");
    expect(formatDay("2026-12-12", "zh")).toBe("12月12日（周六）");
  });

  it("keeps a time range compact when both ends share a meridiem", () => {
    expect(formatWhen(byId("washington-dc"), "en")).toBe("Sat, Dec 12 · 1:00–4:00 PM ET");
    expect(formatWhen(byId("washington-dc"), "zh")).toBe("12月12日（周六）·下午1:00–4:00（东部时间）");
  });

  it("repeats the meridiem when the range crosses noon", () => {
    expect(formatWhen({ ...byId("washington-dc"), start: "11:00", end: "13:00" }, "en")).toBe(
      "Sat, Dec 12 · 11:00 AM–1:00 PM ET",
    );
  });

  it("says a single start time once", () => {
    expect(formatWhen(byId("los-angeles"), "en")).toBe("Sat, Dec 12 · 11:00 AM PT");
    expect(formatWhen(byId("los-angeles"), "zh")).toBe("12月12日（周六）·上午11:00（太平洋时间）");
  });

  it("admits when a time or the whole event is still to be announced", () => {
    expect(formatWhen(byId("austin"), "en")).toBe("Sat, Dec 12 · time to be announced");
    expect(formatWhen(byId("san-diego"), "en")).toBe("Sat, Dec 12 · details to be announced");
    expect(formatWhen(byId("san-diego"), "zh")).toBe("12月12日（周六）·详情待定");
  });

  it("puts the follow-on days on their own date", () => {
    expect(formatWhen(byId("dublin"), "en")).toBe("Sun, Dec 13 · 3:00 PM PT");
    expect(formatWhen(byId("cherry-hill"), "en")).toBe("Sat, Dec 19 · 5:30–7:00 PM ET");
  });
});
