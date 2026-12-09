// Content data. Edit freely; `npm run check` validates types and translations.
import type { Localized } from "../i18n/types";

export const CATEGORIES = {
  life: {
    en: "His life",
    zh: "他的一生",
  },
  case: {
    en: "The case",
    zh: "案件",
  },
  community: {
    en: "Community",
    zh: "社区",
  },
  officials: {
    en: "Officials",
    zh: "官方",
  },
} as const satisfies Record<string, Localized>;

export type Category = keyof typeof CATEGORIES;
export const CATEGORY_IDS = Object.keys(CATEGORIES) as Category[];
