import { STORAGE_KEYS } from "../../config";
import { counter } from "../lib/counter";
import { $ } from "../lib/dom";
import { store } from "../lib/storage";
import { fill, type PageData } from "../page-data";

/** Visit counter in the footer: counts once per browser session. */
export function initVisits({ strings, locale, counters }: PageData): void {
  const el = $("#visits");
  const first = !store.get(STORAGE_KEYS.visited, "session");
  counter(counters.visits, first)
    .then((n) => {
      if (first) store.set(STORAGE_KEYS.visited, "1", "session");
      el.textContent = fill(
        n === 1 ? strings.visits_one : strings.visits_many,
        new Intl.NumberFormat(locale).format(n),
      );
      el.hidden = false;
    })
    .catch(() => {
      /* counter is decorative; stay hidden */
    });
}
