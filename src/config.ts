/** Site-wide constants. Anything that might change lives here, not in components. */

export const SITE_URL = "https://jiecailiang.me";

export const GOFUNDME_URL = "https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway";
export const PETITION_URL = "https://www.change.org/p/justice-for-jie-cai-liang-request-a-different-presiding-judge";
export const BROOKLYN_DA_STATEMENT_URL =
  "https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/";

/** Where the source and its issue forms live; linked from the contribute page and the footer. */
export const REPO_URL = "https://github.com/Ch0sen1/jacky-liang-memorial";
export const ISSUES_URL = `${REPO_URL}/issues/new/choose`;

/**
 * Shared counters (flowers, visits) on abacus.jasoncameron.dev.
 * `npm run build:test` sets PUBLIC_COUNTER_NS so local testing never touches the real counts.
 */
export const COUNTER_API = "https://abacus.jasoncameron.dev";
const counterNamespace = import.meta.env?.["PUBLIC_COUNTER_NS"] ?? "jacky-liang-memorial";
export const COUNTER_KEYS = {
  flowers: `${counterNamespace}/flowers`,
  visits: `${counterNamespace}/visits`,
} as const;

/** Date range covered by the timeline's date strip (the 2022 entry sits before a break). */
export const STRIP_RANGE = { start: "2026-11-24", end: "2026-12-15" } as const;

/** localStorage / sessionStorage keys. */
export const STORAGE_KEYS = {
  theme: "jl-theme",
  lang: "jl-lang",
  lastVisit: "jl-last-visit",
  baseline: "jl-baseline",
  flowerDay: "jl-flower-day",
  visited: "jl-visited",
} as const;
