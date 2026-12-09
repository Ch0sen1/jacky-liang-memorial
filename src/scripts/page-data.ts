/** Page context handed from the build to the browser via <script type="application/json" id="page-data">. */
import type { ClientStrings, Lang } from "../i18n";

export interface PageData {
  lang: Lang;
  other: Lang;
  locale: string;
  strings: ClientStrings;
  counters: { flowers: string; visits: string };
}

export const PAGE_DATA_ID = "page-data";

export function readPageData(doc: Document = document): PageData {
  const el = doc.getElementById(PAGE_DATA_ID);
  if (!el?.textContent) throw new Error(`#${PAGE_DATA_ID} is missing`);
  return JSON.parse(el.textContent) as PageData;
}

/** Fill "{n}" in a translated template. */
export const fill = (template: string, n: string): string => template.replace("{n}", n);
