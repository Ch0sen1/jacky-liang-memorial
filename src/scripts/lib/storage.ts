/** Storage that never throws (private mode, blocked cookies, quota). */
type Area = "local" | "session";

const area = (which: Area): Storage | null => {
  try {
    return which === "local" ? window.localStorage : window.sessionStorage;
  } catch {
    return null;
  }
};

export const store = {
  get(key: string, which: Area = "local"): string | null {
    try {
      return area(which)?.getItem(key) ?? null;
    } catch {
      return null;
    }
  },
  set(key: string, value: string, which: Area = "local"): void {
    try {
      area(which)?.setItem(key, value);
    } catch {
      /* storage unavailable: feature degrades gracefully */
    }
  },
  remove(key: string, which: Area = "local"): void {
    try {
      area(which)?.removeItem(key);
    } catch {
      /* ignore */
    }
  },
};
