/**
 * Bolds the numbers that carry the weight of a sentence — an age, a prison term, a sum, a
 * count, a court date — so a reader skimming the timeline still sees them.
 *
 * The content files stay plain text: no <strong> tags in `entries.ts`. This runs at build
 * time, escapes the text, then wraps only the numbers that matter. It is deliberately
 * narrow: a year on its own, a street number or a platform are left alone.
 */

/** Combined into one alternation, in this order: the longest form wins at each position. */
const SOURCES = [
  // Sentences and durations
  String.raw`\b\d+\s+to\s+life\b`,
  String.raw`\b(?:up to |at least |more than |about |nearly |only |another )?\d+(?:[.,]\d+)?(?:\s*(?:–|-|to)\s*\d+)? ?(?:years?|months?|days?|weeks?|hours?|hrs?)(?: to life)?\b`,
  // The same durations written out, as the timeline often does ("nine days on life support")
  String.raw`\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) (?:days?|weeks?|months?|years?|hours?)\b`,
  // Ages
  String.raw`\b\d{1,2}[ -]year-old\b`,
  String.raw`\b(?:age|aged) \d{1,2}\b`,
  // Money
  String.raw`\$\d[\d,]*(?:\.\d+)?(?:\s?(?:million|billion|thousand))?`,
  // Big counts: 10,000 · 100,000
  String.raw`\b\d{1,3}(?:,\d{3})+\b`,
  // Counts with a unit, with or without a qualifier: "more than 50 people"
  String.raw`\b(?:(?:up to|at least|more than|about|nearly|over|only) )?\d[\d,]*\+? (?:cities|city|people|signatures|donors|rallies|gatherings|entries)\b`,
  // Times: 9:30 pm
  String.raw`\b\d{1,2}:\d{2}\s?(?:am|pm|a\.m\.|p\.m\.)\b`,
  // Percentages
  String.raw`\b\d+(?:\.\d+)?%`,
  // Dates: Dec 12 / December 12
  String.raw`\b(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec)\.? \d{1,2}\b`,
  // Chinese: the full date first, then the pieces
  String.raw`\d{4}年\d{1,2}月\d{1,2}日`,
  String.raw`\d{1,2}月\d{1,2}日`,
  String.raw`\d+(?:\.\d+)?万美元`,
  String.raw`\d+(?:\.\d+)?万(?:人|签名|元)?`,
  String.raw`\d+(?:\.\d+)?多?(?:年|个月|岁|天|人)`,
];

const PATTERN = new RegExp(SOURCES.join("|"), "gu");

const escapeHtml = (text: string): string => text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/>/gu, "&gt;");

/**
 * Returns HTML: the text, escaped, with each matching number wrapped in
 * `<strong class="n">`. Pass it to `set:html`, never to a text interpolation.
 */
export function emphasize(text: string): string {
  return escapeHtml(text).replace(PATTERN, (match) => `<strong class="n">${match}</strong>`);
}

/** Every fragment `emphasize` would wrap, in order — used by the tests and for review. */
export const emphasizedFragments = (text: string): string[] => text.match(PATTERN) ?? [];
