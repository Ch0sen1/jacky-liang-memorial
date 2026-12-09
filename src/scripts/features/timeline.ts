import { STORAGE_KEYS, STRIP_RANGE } from "../../config";
import { formatYMD, isUpcoming, localToday } from "../../lib/dates";
import { stripPosition } from "../../lib/timeline";
import { $, $$, replayClass } from "../lib/dom";
import { store } from "../lib/storage";
import type { PageData } from "../page-data";

/**
 * Progressive enhancement for the timeline. Filters (CSS radios), expanders (<details>)
 * and deep links (#id) already work without JS; this adds:
 * live "today" line, "New" tags, date-strip jumps, copy-link and hash handling.
 */
export function initTimeline({ strings, lang }: PageData): void {
  const list = $("ol.tl");
  const entries = $$<HTMLLIElement>(".ev", list);
  const strip = $(".strip");
  const now = new Date();
  const today = localToday(now);

  // ---- today line + past/upcoming, from the visitor's clock (the build may be days old) ----
  const todayRow = $("li.today", list);
  let firstPast: HTMLLIElement | null = null;
  for (const li of entries) {
    const upcoming = isUpcoming(li.dataset["day"] ?? "", today);
    li.classList.toggle("upcoming", upcoming);
    li.classList.toggle("past", !upcoming);
    const when = $(".when", li);
    const text = when.textContent ?? "";
    const base = text.endsWith(strings.upcoming) ? text.slice(0, -strings.upcoming.length) : text;
    when.textContent = base + (upcoming ? strings.upcoming : "");
    if (!upcoming && !firstPast) firstPast = li;
  }
  list.insertBefore(todayRow, firstPast);
  $(".today-label", todayRow).textContent = formatYMD(now.getFullYear(), now.getMonth() + 1, now.getDate(), lang);
  $(".up-note", todayRow).hidden = !list.querySelector(".ev.upcoming");

  const pos = `${stripPosition(today, STRIP_RANGE)}%`;
  $$(".tick, .lbl.t", strip).forEach((el) => (el.style.left = pos));
  $$<HTMLAnchorElement>(".sdot", strip).forEach((dot) => {
    const upcoming = isUpcoming(dot.dataset["day"] ?? "", today);
    dot.classList.toggle("upcoming", upcoming);
    dot.classList.toggle("past", !upcoming);
  });

  // ---- "New" since the last visit (baseline kept for the whole browser session) ----
  let baseline = store.get(STORAGE_KEYS.baseline, "session");
  if (baseline === null) {
    baseline = store.get(STORAGE_KEYS.lastVisit) ?? "";
    store.set(STORAGE_KEYS.baseline, baseline, "session");
  }
  store.set(STORAGE_KEYS.lastVisit, now.toISOString());
  if (baseline) {
    const since = Date.parse(baseline);
    for (const li of entries) {
      if (Date.parse(li.dataset["added"] ?? "") > since) $(".new", li).hidden = false;
    }
  }

  // ---- open + highlight ----
  const isVisible = (li: HTMLElement): boolean => getComputedStyle(li).display !== "none";
  const showAll = (): void => {
    $<HTMLInputElement>("#f-all").checked = true;
  };
  const open = (li: HTMLElement): void => {
    $<HTMLDetailsElement>("details", li).open = true;
    replayClass(li, "flash");
  };

  strip.addEventListener("click", (event) => {
    const dot = (event.target as Element | null)?.closest<HTMLAnchorElement>(".sdot");
    if (!dot) return;
    event.preventDefault();
    let day = entries.filter((li) => li.dataset["day"] === dot.dataset["day"]);
    if (!day.some(isVisible)) showAll();
    day = day.filter(isVisible);
    day.forEach(open);
    day[0]?.scrollIntoView({ block: "start" });
    history.replaceState(null, "", dot.getAttribute("href"));
  });

  // ---- copy link ----
  for (const link of $$<HTMLAnchorElement>(".copy", list)) {
    link.textContent = strings.copy;
    link.addEventListener("click", async (event) => {
      event.preventDefault();
      const hash = link.getAttribute("href") ?? "";
      try {
        await navigator.clipboard.writeText(location.href.split("#")[0] + hash);
        link.textContent = strings.copied;
      } catch {
        history.replaceState(null, "", hash);
        link.textContent = strings.inbar;
      }
      setTimeout(() => (link.textContent = strings.copy), 2000);
    });
  }

  // ---- arriving with a link ----
  const openHash = (): void => {
    if (!location.hash) return;
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    const li = target?.closest<HTMLElement>(".ev");
    if (!li) return;
    if (!isVisible(li)) showAll();
    open(li);
    li.scrollIntoView({ block: "start" });
  };
  openHash();
  addEventListener("hashchange", openHash);
}
