import { describe, expect, it } from "vitest";
import { dayKey, daysBetween, formatLong, formatShort, isUpcoming, localToday, parseDate } from "../src/lib/dates";

describe("dates", () => {
  it("parses full days and bare years", () => {
    expect(parseDate("2026-12-05")).toEqual({ y: 2026, m: 12, d: 5 });
    expect(parseDate("2022")).toEqual({ y: 2022, m: 1, d: 1 });
    expect(() => parseDate("12/05/2026")).toThrow(/Invalid content date/);
  });

  it("formats in both languages", () => {
    expect(formatShort("2026-12-05", "en")).toBe("Dec 5");
    expect(formatShort("2026-12-05", "zh")).toBe("12月5日");
    expect(formatLong("2026-12-05", "en")).toBe("Dec 5, 2026");
    expect(formatLong("2026-12-05", "zh")).toBe("2026年12月5日");
    expect(formatLong("2022", "zh")).toBe("2022年");
  });

  it("compares against today", () => {
    expect(isUpcoming("2026-12-14", "2026-12-08")).toBe(true);
    expect(isUpcoming("2026-12-08", "2026-12-08")).toBe(false);
    expect(isUpcoming("2022", "2026-12-08")).toBe(false);
    expect(dayKey("2022")).toBe("2022-01-01");
  });

  it("counts days across DST and month ends", () => {
    expect(daysBetween("2026-11-24", "2026-12-15")).toBe(21);
    expect(daysBetween("2026-03-07", "2026-03-09")).toBe(2);
  });

  it("uses the local calendar day", () => {
    expect(localToday(new Date(2026, 11, 8, 23, 59))).toBe("2026-12-08");
  });
});
