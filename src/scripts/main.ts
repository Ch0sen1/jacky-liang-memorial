import { initFlower } from "./features/flower";
import { initLanguage } from "./features/language";
import { initTheme } from "./features/theme";
import { initTimeline } from "./features/timeline";
import { initVideo } from "./features/video";
import { initVisits } from "./features/visits";
import { readPageData, type PageData } from "./page-data";

/** Each feature is isolated: if one fails, the rest of the page still works. */
const FEATURES: ReadonlyArray<[name: string, init: (data: PageData) => void]> = [
  ["language", initLanguage],
  ["theme", initTheme],
  ["timeline", initTimeline],
  ["flower", initFlower],
  ["visits", initVisits],
  ["video", initVideo],
];

export function main(): void {
  const data = readPageData();
  for (const [name, init] of FEATURES) {
    try {
      init(data);
    } catch (error) {
      console.error(`[memorial] ${name} failed to start`, error);
    }
  }
}
