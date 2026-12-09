/**
 * Content integrity: runs on every `npm test`, so a typo in entries.ts or strings.ts fails
 * before it reaches the live site.
 */
import { describe, expect, it } from "vitest";
import { STRIP_RANGE } from "../src/config";
import { CATEGORY_IDS } from "../src/content/categories";
import { ENTRIES } from "../src/content/entries";
import cache from "../src/content/media-cache.json";
import { strings } from "../src/i18n/strings";
import { LANGS } from "../src/i18n/types";
import { dayKey, parseDate } from "../src/lib/dates";

describe("timeline entries", () => {
  it("have unique kebab-case ids", () => {
    const ids = ENTRIES.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it.each(ENTRIES.map((e) => [e.id, e] as const))("%s is complete and valid", (_, entry) => {
    expect(() => parseDate(entry.date)).not.toThrow();
    expect(CATEGORY_IDS).toContain(entry.category);
    expect(Number.isNaN(Date.parse(entry.added))).toBe(false);
    for (const lang of LANGS) {
      expect(entry.title[lang].trim(), `title.${lang}`).not.toBe("");
      expect(entry.body[lang].trim(), `body.${lang}`).not.toBe("");
    }
    expect(entry.sources.length, "at least one source").toBeGreaterThan(0);
    for (const s of entry.sources) expect(s.url).toMatch(/^https:\/\//);
  });

  it("full-day entries fall inside the date strip range (or extend it)", () => {
    for (const e of ENTRIES.filter((x) => x.date.length === 10)) {
      expect(dayKey(e.date) >= STRIP_RANGE.start && dayKey(e.date) <= STRIP_RANGE.end, e.id).toBe(true);
    }
  });

  it("marks a minority of entries as key events", () => {
    const n = ENTRIES.filter((e) => e.highlight).length;
    expect(n).toBeGreaterThanOrEqual(6);
    expect(n).toBeLessThan(ENTRIES.length / 2);
  });

  it("Chinese text uses 梁杰财 (not 梁杰才)", () => {
    const zh = [
      ...ENTRIES.flatMap((e) => [e.title.zh, e.body.zh, ...(e.media ?? []).map((m) => m.titleZh ?? "")]),
      ...Object.values(strings).map((s) => s.zh),
    ];
    expect(zh.filter((s) => s.includes("杰才"))).toEqual([]);
  });
});

describe("media", () => {
  it("every attached link has a cached preview (run `npm run media`)", () => {
    const missing = ENTRIES.flatMap((e) => e.media ?? [])
      .filter((m) => !(m.url in cache))
      .map((m) => m.url);
    expect(missing).toEqual([]);
  });
});

describe("UI strings", () => {
  it.each(Object.entries(strings))("%s has text in every language", (_, value) => {
    for (const lang of LANGS) expect(value[lang]).toBeTypeOf("string");
  });

  it("templates keep their {n} placeholder in both languages", () => {
    for (const [key, value] of Object.entries(strings)) {
      if (value.en.includes("{n}")) expect(value.zh, key).toContain("{n}");
    }
  });
});
