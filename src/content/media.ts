import { dayKey } from "../lib/dates";
import { fallbackInfo, type MediaCache, type MediaInfo } from "../lib/media";
import cache from "./media-cache.json";
import type { Entry, MediaRef } from "./types";
import { VOICE_POSTS } from "./voices";

const previews = cache as MediaCache;

/** Preview data for a URL; falls back to a plain link if `npm run media` hasn't fetched it. */
export const getMediaInfo = (url: string): MediaInfo => previews[url] ?? fallbackInfo(url);

/** Every attached media item once, newest first, for the Coverage section. */
export function coverageList(entries: readonly Entry[]): MediaRef[] {
  const seen = new Set<string>();
  return entries
    .flatMap((e) => e.media ?? [])
    .sort((a, b) => dayKey(b.date).localeCompare(dayKey(a.date)))
    .filter((m) => !seen.has(m.url) && Boolean(seen.add(m.url)));
}

/** Posts by actors, athletes and artists, in the curated order of `voices.ts`. */
export const voiceList = (): readonly MediaRef[] => VOICE_POSTS;
