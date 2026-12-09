import { STORAGE_KEYS } from "../../config";
import { localToday } from "../../lib/dates";
import { counter } from "../lib/counter";
import { $, replayClass } from "../lib/dom";
import { store } from "../lib/storage";
import { fill, type PageData } from "../page-data";

const FLOAT_OFFSETS = [14, 30, 0];

/** "Lay a flower": a shared counter, one flower per browser per day, with a small animation. */
export function initFlower({ strings, locale, counters }: PageData): void {
  const box = $("#flower");
  const button = $<HTMLButtonElement>("button", box);
  const label = $(".flower-label", box);
  const output = $(".flower-count", box);
  const format = new Intl.NumberFormat(locale).format;
  const today = localToday();

  const show = (n: number, bump = false): void => {
    // Templates are trusted build-time strings containing <b>{n}</b>.
    output.innerHTML = fill(n === 1 ? strings.fl_one : strings.fl_many, format(n));
    if (bump) output.querySelector("b")?.classList.add("bump");
  };
  const markLaid = (): void => {
    button.setAttribute("aria-pressed", "true");
    label.textContent = strings.fl_laid;
  };
  const animate = (): void => {
    replayClass(button, "bloom");
    const icon = $<SVGElement>("svg", button);
    FLOAT_OFFSETS.forEach((left, i) => {
      const clone = icon.cloneNode(true) as SVGElement;
      clone.classList.add("flower-float");
      clone.style.left = `${left}px`;
      clone.style.animationDelay = `${i * 0.12}s`;
      clone.addEventListener("animationend", () => clone.remove());
      button.appendChild(clone);
    });
  };

  box.hidden = false;
  if (store.get(STORAGE_KEYS.flowerDay) === today) markLaid();
  counter(counters.flowers)
    .then((n) => show(n))
    .catch(() => (output.textContent = strings.fl_na));

  button.addEventListener("click", async () => {
    if (button.getAttribute("aria-pressed") === "true" || button.disabled) return;
    button.disabled = true;
    animate();
    try {
      const n = await counter(counters.flowers, true);
      store.set(STORAGE_KEYS.flowerDay, today);
      markLaid();
      show(n, true);
    } catch {
      output.textContent = strings.fl_err;
    } finally {
      button.disabled = false;
    }
  });
}
