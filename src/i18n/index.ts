import { strings, type StringKey } from "./strings";
import type { Lang, Localized } from "./types";

export type { Lang, Localized, StringKey };
export { LANGS } from "./types";

/** Output file for each language. Separate pages so both work without JavaScript. */
export const PAGES: Readonly<Record<Lang, string>> = { en: "index.html", zh: "zh.html" };

/** The contribute page, same idea: one file per language, no JavaScript involved. */
export const CONTRIBUTE_PAGES: Readonly<Record<Lang, string>> = {
  en: "contribute.html",
  zh: "zh-contribute.html",
};

export const otherLang = (lang: Lang): Lang => (lang === "en" ? "zh" : "en");

export const t = (lang: Lang, key: StringKey): string => strings[key][lang];

/** Bind a language once: `const tr = useTranslations(lang); tr("title")`. */
export const useTranslations =
  (lang: Lang) =>
  (key: StringKey): string =>
    t(lang, key);

export const localize = (value: Localized, lang: Lang): string => value[lang];

/** Strings the browser scripts need, serialised into the page as JSON. */
export const CLIENT_STRING_KEYS = [
  "copy",
  "copied",
  "inbar",
  "upcoming",
  "fl_laid",
  "fl_one",
  "fl_many",
  "fl_na",
  "fl_err",
  "visits_one",
  "visits_many",
  "th_to_light",
  "th_to_dark",
] as const satisfies readonly StringKey[];

export type ClientStringKey = (typeof CLIENT_STRING_KEYS)[number];
export type ClientStrings = Record<ClientStringKey, string>;

export const clientStrings = (lang: Lang): ClientStrings =>
  Object.fromEntries(CLIENT_STRING_KEYS.map((k) => [k, t(lang, k)])) as ClientStrings;
