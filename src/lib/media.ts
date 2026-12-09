/** Link-preview types and URL helpers, shared by the page and scripts/fetch-media.ts. */

export type MediaKind = "youtube" | "x" | "instagram" | "article";

interface MediaBase {
  url: string;
  title: string;
  author: string;
  provider: string;
  thumb?: string | null;
}
export interface YouTubeInfo extends MediaBase {
  kind: "youtube";
  id: string;
}
export interface PostInfo extends MediaBase {
  kind: "x" | "instagram";
  handle?: string;
  posted?: string;
}
export interface ArticleInfo extends MediaBase {
  kind: "article";
}
export type MediaInfo = YouTubeInfo | PostInfo | ArticleInfo;
export type MediaCache = Record<string, MediaInfo>;

export function kindOf(url: string): MediaKind {
  const host = new URL(url).hostname.toLowerCase();
  if (host.includes("youtube.com") || host.includes("youtu.be")) return "youtube";
  if (host.endsWith("x.com") || host.endsWith("twitter.com")) return "x";
  if (host.endsWith("instagram.com")) return "instagram";
  return "article";
}

export function youtubeId(url: string): string {
  const u = new URL(url);
  if (u.hostname.includes("youtu.be")) return u.pathname.split("/")[1] ?? "";
  const [, first, second] = u.pathname.split("/");
  if (first === "shorts" || first === "embed") return second ?? "";
  return u.searchParams.get("v") ?? "";
}

/** Filesystem-safe name derived from a URL (last 60 chars). */
export const slug = (url: string): string =>
  url
    .replace(/^[a-z]+:\/\//i, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(-60);

/** Used when a preview could not be fetched: the card still links to the URL. */
export function fallbackInfo(url: string): MediaInfo {
  const provider = new URL(url).hostname.replace(/^www\./, "");
  const base = { url, title: url, author: "", provider, thumb: null };
  const kind = kindOf(url);
  if (kind === "youtube") return { ...base, kind, id: youtubeId(url) };
  if (kind === "x" || kind === "instagram") return { ...base, kind };
  return { ...base, kind };
}
