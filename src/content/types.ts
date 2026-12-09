import type { Localized } from "../i18n/types";
import type { ContentDate } from "../lib/dates";
import type { Category } from "./categories";

export interface Source {
  name: string;
  url: string;
}

/** A video, post or article attached to an entry. Previews come from media-cache.json. */
export interface MediaRef {
  url: string;
  /** When it was published; orders the Coverage section. */
  date: string;
  /** Chinese title shown on zh.html (the original title is used otherwise). */
  titleZh?: string;
}

export interface Entry {
  /** Stable, unique, kebab-case. Used for deep links: #<id>-d */
  id: string;
  date: ContentDate;
  category: Category;
  /** ISO timestamp when the entry was published; drives the "New" tag. */
  added: string;
  /** Marks a key event: stronger row, open by default, larger date-strip dot. */
  highlight?: boolean;
  title: Localized;
  body: Localized;
  sources: Source[];
  media?: MediaRef[];
}
