import { STORAGE_KEYS } from "../../config";
import { $ } from "../lib/dom";
import { store } from "../lib/storage";
import type { PageData } from "../page-data";

/** The switch is a plain link; JS remembers the choice and keeps the visitor's place (#anchor). */
export function initLanguage({ other }: PageData): void {
  const link = $<HTMLAnchorElement>("#lang");
  link.addEventListener("click", () => {
    store.set(STORAGE_KEYS.lang, other);
    const page = (link.getAttribute("href") ?? "").split("#")[0] ?? "";
    link.href = page + location.hash;
  });
}
