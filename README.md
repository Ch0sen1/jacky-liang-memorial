# jiecailiang.me

An unofficial bilingual (English / 简体中文) memorial for Jie Cai "Jacky" Liang (梁杰财), 1984–2026.

> Jacky came to New York in 2022 and cooked in a Brooklyn kitchen for other people's families,
> sending the money home to his own. He was 42, a husband and a father. On 25 November 2026 he
> was beaten on a D train and died nine days later. This site is his name, written down.

> 2022 年，杰财来到纽约，在布鲁克林的厨房里为别人的家庭做饭，把钱寄回自己的家。
> 他 42 岁，是丈夫，也是父亲。2026 年 11 月 25 日，他在 D 线上遭人殴打，九天后去世。
> 这个网站，是替他把名字写下来。

Corrections are welcome and wanted — the page is only as good as its sources. Start at
<https://jiecailiang.me/contribute.html> (中文：<https://jiecailiang.me/zh-contribute.html>), which
explains what we publish, what we will not, and how to send a fix without touching code.

Static site built with [Astro](https://astro.build) and TypeScript. Every page works with JavaScript turned off;
scripts only add enhancements (theme toggle, counters, click-to-play video, copy-link, the live "today" line).

## Quick start

```bash
npm install
npm run dev          # http://localhost:4321 with hot reload
npm run verify       # format check, lint, type check, unit tests, production build
npm run deploy -- "Add Dec 10 hearing"   # verify, build and publish to https://jiecailiang.me
```

Requires Node 20+.

## Everyday edits

| Task                         | Where                                                                      |
| ---------------------------- | -------------------------------------------------------------------------- |
| Add or edit a timeline entry | `src/content/entries.ts` (English and Chinese side by side)                |
| Attach a video, post or link | add `{ url, date, titleZh? }` to the entry's `media`, then `npm run media` |
| Change any other page text   | `src/i18n/strings.ts`                                                      |
| Links (GoFundMe, petition)   | `src/config.ts`                                                            |
| Portrait                     | `public/portrait.jpg` (640×800, black and white)                           |
| Look and feel                | `src/styles/` (design rules in `DESIGN.md`)                                |

`npm test` checks the content: unique ids, valid dates, both languages filled in, every source is `https://`,
every attached link has a cached preview, and the Chinese name is written 梁杰财.

## Project layout

```
src/
  config.ts              URLs, counter keys, date-strip range, storage keys
  content/               entries.ts, categories.ts, media-cache.json (generated), types
  i18n/                  strings.ts (all UI text, en + zh), helpers
  lib/                   pure logic shared by build and browser: dates, timeline, media URLs
  components/            Astro components, one per page section; timeline/ for the timeline
  layouts/BaseLayout     <head>, SEO tags, pre-paint theme/language script
  pages/                 index.astro → index.html (en), zh.astro → zh.html (zh),
                         contribute.astro / zh-contribute.astro → the contribute page
  scripts/               browser TypeScript: main.ts starts each feature in isolation
  styles/                tokens, base, one file per section
scripts/
  fetch-media.ts         link previews via oEmbed / Open Graph; thumbnails saved to public/media
  deploy.sh              verify → build → commit dist/ to the gh-pages branch (what Pages serves)
tests/                   Vitest unit + content-integrity tests
legacy/                  the previous Python generator, kept for reference
```

## Design decisions

- **Two static pages, not a JS language toggle**, so search engines and no-JS visitors get each language.
  The choice is remembered in `localStorage` and the `<head>` script redirects before paint.
- **No third-party scripts or trackers.** Link previews are fetched at build time and thumbnails served locally.
  YouTube loads from `youtube-nocookie.com` only after a click.
- **Counters** (flowers, visits) use the free abacus.jasoncameron.dev API. `npm run build:test` points them at a
  throwaway namespace; `deploy.sh` refuses to publish a test build.
- **Facts**: every entry cites sources; unverified claims are left out; names and photos come from published reporting.

## Contributing

Source: **https://github.com/Ch0sen1/jacky-liang-memorial**

Issues and pull requests are welcome — corrections especially. Read `CONTRIBUTING.md`: the
editorial rules there (a source for every claim, names and photos only from published reporting, bilingual parity,
works without JavaScript) are enforced in review, and CI runs `npm run verify` on every pull
request. `main` is protected, so nothing reaches the site without a reviewed pull request.

If you only want to report something, use an issue form — no git needed.

- Fact correction · New gathering · Broken link

## Licence

Code is MIT (`LICENSE`). The writing, translations and photographs are CC BY-ND 4.0
(`LICENSE-CONTENT.md`) — share and quote with credit and a link, no modified versions, no
commercial use.

## Hosting

GitHub Pages serves the `gh-pages` branch of this repository (built files only; `main` holds the source).
The custom domain `jiecailiang.me` is registered at GoDaddy (four `A` records to GitHub Pages, `www` CNAME
to `ch0sen1.github.io`). HTTPS is enforced.
