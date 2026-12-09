/**
 * Fetch link-preview data (title, author, thumbnail) for every media URL in src/content/entries.ts.
 *   npm run media           fetch only URLs that aren't cached yet
 *   npm run media:refresh   re-fetch everything
 * Results go to src/content/media-cache.json; thumbnails to public/media/ (the site never hotlinks).
 * YouTube and X use their public oEmbed endpoints; Instagram and articles use Open Graph tags.
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ENTRIES } from "../src/content/entries";
import { VOICE_POSTS } from "../src/content/voices";
import { fallbackInfo, kindOf, slug, youtubeId, type MediaCache, type MediaInfo } from "../src/lib/media";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE_FILE = join(ROOT, "src/content/media-cache.json");
const THUMB_DIR = join(ROOT, "public/media");
const BROWSER_UA = "Mozilla/5.0 (memorial-site link preview)";
const CRAWLER_UA = "facebookexternalhit/1.1"; // Instagram only serves OG tags to preview crawlers

async function get(url: string, userAgent = BROWSER_UA): Promise<Response> {
  const res = await fetch(url, {
    headers: { "User-Agent": userAgent },
    redirect: "follow",
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res;
}

const decode = (s: string): string =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x([0-9a-f]+);/gi, (_, h: string) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d: string) => String.fromCodePoint(Number(d)))
    .replace(/&amp;/g, "&");

function ogTag(page: string, prop: string): string {
  const a = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']*)`, "i").exec(page);
  const b = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+(?:property|name)=["']${prop}["']`, "i").exec(page);
  return decode((a ?? b)?.[1] ?? "").trim();
}

/** Download a thumbnail; returns the site-relative path, or null (thumbnails are optional). */
async function saveThumb(imageUrl: string, name: string): Promise<string | null> {
  if (!imageUrl) return null;
  try {
    await mkdir(THUMB_DIR, { recursive: true });
    const bytes = Buffer.from(await (await get(imageUrl)).arrayBuffer());
    await writeFile(join(THUMB_DIR, `${name}.jpg`), bytes);
    return `media/${name}.jpg`;
  } catch (error) {
    console.warn(`  thumbnail failed for ${name}: ${String(error)}`);
    return null;
  }
}

async function fetchYouTube(url: string): Promise<MediaInfo> {
  const id = youtubeId(url);
  const j = (await (await get(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(url)}`)).json()) as {
    title: string;
    author_name: string;
  };
  const thumb = await saveThumb(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`, `yt-${id}`);
  return { kind: "youtube", url, id, title: j.title, author: j.author_name, provider: "YouTube", thumb };
}

async function fetchX(url: string): Promise<MediaInfo> {
  const j = (await (
    await get(`https://publish.twitter.com/oembed?omit_script=1&dnt=true&url=${encodeURIComponent(url)}`)
  ).json()) as { html: string; author_name: string; author_url: string; url?: string };
  const body = /<p[^>]*>([\s\S]*?)<\/p>/.exec(j.html)?.[1] ?? "";
  const text = decode(body.replace(/<br\s*\/?>/g, "\n").replace(/<[^>]+>/g, ""))
    .trim()
    .replace(/\s*pic\.twitter\.com\/\S+$/, "")
    // Tweets often use a line holding only a full stop as a spacer; it reads as noise here.
    .replace(/\n\s*[.·]\s*(?=\n)/g, "");
  const dates = [...j.html.matchAll(/>([A-Z][a-z]+ \d{1,2}, \d{4})<\/a>/g)].map((m) => m[1]);
  const handle = new URL(j.author_url).pathname.replace(/^\/|\/$/g, "");
  return {
    kind: "x",
    url: j.url ?? url,
    title: text,
    author: j.author_name,
    handle,
    provider: "X",
    posted: dates.at(-1) ?? "",
  };
}

async function fetchInstagram(url: string): Promise<MediaInfo> {
  const page = await (await get(url, CRAWLER_UA)).text();
  const [author = "", caption = ""] = ogTag(page, "og:title").split(" on Instagram: "); // 'MC Jin on Instagram: "…"'
  const meta = / - (\S+) on ([A-Z][a-z]+ \d{1,2}, \d{4})/.exec(ogTag(page, "og:description"));
  const thumb = await saveThumb(ogTag(page, "og:image"), `ig-${slug(url)}`);
  return {
    kind: "instagram",
    url,
    // Captions often use a line holding only a dot as a spacer; it reads as noise here.
    title: caption
      .trim()
      .replace(/^["“]|["”]$/g, "")
      .replace(/\n\s*[.·]\s*(?=\n)/g, ""),
    author: author.trim(),
    handle: meta?.[1] ?? "",
    posted: meta?.[2] ?? "",
    provider: "Instagram",
    thumb,
  };
}

async function fetchArticle(url: string): Promise<MediaInfo> {
  const page = await (await get(url)).text();
  const title = ogTag(page, "og:title") || decode(/<title>([\s\S]*?)<\/title>/i.exec(page)?.[1] ?? url).trim();
  const site = ogTag(page, "og:site_name") || new URL(url).hostname.replace(/^www\./, "");
  const thumb = await saveThumb(ogTag(page, "og:image"), `pg-${slug(url)}`);
  return { kind: "article", url, title, author: site, provider: site, thumb };
}

const FETCHERS = { youtube: fetchYouTube, x: fetchX, instagram: fetchInstagram, article: fetchArticle } as const;

async function main(): Promise<void> {
  const refresh = process.argv.includes("--refresh");
  const cache: MediaCache = existsSync(CACHE_FILE)
    ? (JSON.parse(await readFile(CACHE_FILE, "utf8")) as MediaCache)
    : {};
  const urls = [
    ...new Set([...ENTRIES.flatMap((e) => e.media ?? []).map((m) => m.url), ...VOICE_POSTS.map((m) => m.url)]),
  ];
  let changed = 0;
  let failed = 0;

  for (const url of urls) {
    if (!refresh && cache[url]) continue;
    console.log(`fetching ${url}`);
    try {
      cache[url] = await FETCHERS[kindOf(url)](url);
      changed++;
    } catch (error) {
      failed++;
      console.warn(`  failed: ${String(error)}`);
      cache[url] ??= fallbackInfo(url);
    }
  }

  if (changed || failed) await writeFile(CACHE_FILE, `${JSON.stringify(cache, null, 1)}\n`, "utf8");
  console.log(
    `${urls.length} media URLs: ${changed} fetched, ${failed} failed, ${urls.length - changed - failed} cached`,
  );
}

await main();
