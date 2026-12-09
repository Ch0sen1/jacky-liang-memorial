/**
 * `emphasize()` runs over every timeline body and case card, so a bad pattern would either
 * miss the number that matters or bold half the sentence. These cases pin both edges.
 */
import { describe, expect, it } from "vitest";
import { emphasizedFragments, emphasize } from "../src/lib/emphasis";

const wrap = (s: string) => `<strong class="n">${s}</strong>`;

describe("emphasize", () => {
  it("bolds an age", () => {
    expect(emphasize("The 17-year-old is charged.")).toBe(`The ${wrap("17-year-old")} is charged.`);
    expect(emphasize("a 12 year old")).toContain(wrap("12 year"));
  });

  it("bolds a sentence, including 'to life'", () => {
    expect(emphasize("A maximum of 25 years to life.")).toContain(wrap("25 years to life"));
    expect(emphasize("up to 18 months in custody")).toContain(wrap("up to 18 months"));
  });

  it("bolds a duration written in words", () => {
    expect(emphasize("After nine days on life support")).toContain(wrap("nine days"));
  });

  it("bolds money, counts, percentages and times", () => {
    expect(emphasize("raised $8.25 million")).toContain(wrap("$8.25 million"));
    expect(emphasize("more than 100,000 signatures")).toContain(wrap("more than 100,000 signatures"));
    expect(emphasize("more than 50 people came")).toContain(wrap("more than 50 people"));
    expect(emphasize("a 12% rise")).toContain(wrap("12%"));
    expect(emphasize("Around 9:30 pm he left")).toContain(wrap("9:30 pm"));
  });

  it("bolds dates but not a bare year or a street number", () => {
    expect(emphasize("held on December 12 in Brooklyn")).toContain(wrap("December 12"));
    expect(emphasize("held on Dec 12")).toContain(wrap("Dec 12"));
    expect(emphasize("the Fort Hamilton Parkway platform")).toBe("the Fort Hamilton Parkway platform");
    expect(emphasize("a D train in 2026")).toBe("a D train in 2026");
    expect(emphasize("at 44th Street")).toBe("at 44th Street");
  });

  it("bolds the Chinese forms", () => {
    expect(emphasize("17岁被告")).toBe(`${wrap("17岁")}被告`);
    expect(emphasize("12月12日（周六）")).toContain(wrap("12月12日"));
    expect(emphasize("已有50多人")).toContain(wrap("50多人"));
    expect(emphasize("筹得800万美元")).toContain(wrap("800万美元"));
    expect(emphasize("最高25年至终身")).toContain(wrap("25年"));
  });

  it("escapes markup instead of letting content inject it", () => {
    expect(emphasize("<b>hello</b> & 5 days")).toBe(`&lt;b&gt;hello&lt;/b&gt; &amp; ${wrap("5 days")}`);
  });

  it("never leaves a tag unbalanced", () => {
    const text = "The 17-year-old faces 25 years to life; $1 million was raised by 10,000 people on Dec 12.";
    const html = emphasize(text);
    expect(html.split("<strong").length).toBe(html.split("</strong>").length);
    expect(html.match(/<strong/g)?.length).toBe(emphasizedFragments(text).length);
  });
});
