export const LANGS = ["en", "zh"] as const;
export type Lang = (typeof LANGS)[number];

/** A piece of text in every supported language. */
export type Localized = Readonly<Record<Lang, string>>;
