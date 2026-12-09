import { describe, expect, it } from "vitest";
import { buildRows, groupByDay, sortNewestFirst, stripPosition } from "../src/lib/timeline";

const e = (date: string, id = date) => ({ id, date });
const range = { start: "2026-11-24", end: "2026-12-15" };

describe("timeline", () => {
  it("sorts newest first, bare years last", () => {
    expect(sortNewestFirst([e("2022"), e("2026-12-05"), e("2026-12-14")]).map((x) => x.date)).toEqual([
      "2026-12-14",
      "2026-12-05",
      "2022",
    ]);
  });

  it("groups by day, oldest first", () => {
    const groups = groupByDay([e("2026-12-05", "a"), e("2022", "b"), e("2026-12-05", "c")]);
    expect(groups.map((g) => [g.day, g.entries.map((x) => x.id)])).toEqual([
      ["2022", ["b"]],
      ["2026-12-05", ["a", "c"]],
    ]);
  });

  it("places days on the strip and clamps outside the range", () => {
    expect(stripPosition("2026-11-24", range)).toBe(0);
    expect(stripPosition("2026-12-15", range)).toBe(100);
    expect(stripPosition("2026-12-08", range)).toBe(66.67);
    expect(stripPosition("2027-01-01", range)).toBe(100);
  });

  it("puts the today marker between upcoming and past entries", () => {
    const rows = buildRows([e("2026-12-14"), e("2026-12-05"), e("2026-12-10")], "2026-12-08");
    expect(rows.map((r) => (r.type === "today" ? "today" : `${r.entry.date}:${r.upcoming ? "up" : "past"}`))).toEqual([
      "2026-12-14:up",
      "2026-12-10:up",
      "today",
      "2026-12-05:past",
    ]);
  });

  it("puts the marker last when everything is upcoming", () => {
    const rows = buildRows([e("2026-12-14")], "2026-12-01");
    expect(rows.at(-1)).toEqual({ type: "today" });
  });
});
