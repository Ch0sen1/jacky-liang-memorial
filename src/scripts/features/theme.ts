import { STORAGE_KEYS } from "../../config";
import { $ } from "../lib/dom";
import { store } from "../lib/storage";
import type { PageData } from "../page-data";

/** Dark by default; the light choice is remembered. The <head> script applies it before paint. */
export function initTheme({ strings }: PageData): void {
  const root = document.documentElement;
  const button = $<HTMLButtonElement>("#theme");
  const sync = (): void =>
    button.setAttribute("aria-label", root.dataset["theme"] === "light" ? strings.th_to_dark : strings.th_to_light);

  button.hidden = false;
  sync();
  button.addEventListener("click", () => {
    if (root.dataset["theme"] === "light") delete root.dataset["theme"];
    else root.dataset["theme"] = "light";
    store.set(STORAGE_KEYS.theme, root.dataset["theme"] ?? "dark");
    sync();
  });
}
