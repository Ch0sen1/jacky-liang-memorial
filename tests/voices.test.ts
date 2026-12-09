/**
 * The public-figure posts sit in their own fold under Coverage. Two things can go wrong
 * quietly: a URL that never got a preview (renders as a bare link) and a URL that also lives
 * on a timeline entry (so it appears twice on the page). Both are checked here.
 */
import { describe, expect, it } from "vitest";
import cache from "../src/content/media-cache.json";
import { ENTRIES } from "../src/content/entries";
import { VOICE_POSTS } from "../src/content/voices";
import type { MediaCache } from "../src/lib/media";

const previews = cache as MediaCache;
const entryUrls = new Set(ENTRIES.flatMap((e) => e.media ?? []).map((m) => m.url));

describe("public figure posts", () => {
  it("lists ten posts", () => {
    expect(VOICE_POSTS).toHaveLength(10);
  });

  it("uses unique Instagram permalinks", () => {
    const urls = VOICE_POSTS.map((p) => p.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) {
      expect(url).toMatch(/^https:\/\/www\.instagram\.com\/(p|reel)\/[\w-]+\/$/);
    }
  });

  it("does not repeat a post already attached to a timeline entry", () => {
    for (const post of VOICE_POSTS) expect(entryUrls.has(post.url)).toBe(false);
  });

  it("has a fetched preview with an author and the post's own date", () => {
    for (const post of VOICE_POSTS) {
      const info = previews[post.url];
      if (info?.kind !== "instagram") {
        expect.fail(`${post.url} has no Instagram preview — run npm run media`);
      }
      expect(info.author.length).toBeGreaterThan(1);
      expect(info.title.length).toBeGreaterThan(10);
      expect(info.posted).toMatch(/^[A-Z][a-z]+ \d{1,2}, \d{4}$/);
    }
  });

  it("dates every post for the reader and translates each caption", () => {
    for (const post of VOICE_POSTS) {
      expect(post.date).toMatch(/^2026-12-(0[1-9]|[12]\d|3[01])$/);
      expect(post.titleZh?.trim().length ?? 0).toBeGreaterThan(10);
      // Chinese copy uses full-width punctuation.
      expect(post.titleZh).not.toMatch(/[,.?!](\s|$)/);
    }
  });
});
