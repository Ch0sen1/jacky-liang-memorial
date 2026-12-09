# Contributing

This is a record of what happened to Jacky Liang, kept for his family and for anyone trying
to follow the case. Corrections are as welcome as code. Everything is reviewed by a
maintainer before it reaches <https://jiecailiang.me>, and `main` is protected — nothing
goes live without a pull request.

On the site: <https://jiecailiang.me/contribute.html> · 中文：<https://jiecailiang.me/zh-contribute.html>

## 中文说明

这一页记录梁杰财身上发生的事，为他的家人、也为关心案件进展的人而写。指正和代码一样受到欢迎。

- 每个说法都要有出处：法庭文件、官方声明、新闻报道。没有出处的内容不写。
- 未成年人既不写姓名，也不放照片，即使别的媒体已经公开。
- 被告在判决之前视为无罪，只写指控，不写罪名成立。
- 数字一律注明「据某某报道，某日」，不做估算，也不把两次募捐或两次请愿的数字相加。
- 中英文内容必须一致；姓名统一写作「梁杰财」。
- 不改动别人的照片和视频；页面在关闭 JavaScript 时仍可正常使用。

不会使用 git 也可以帮忙：在 GitHub 上提交一个 issue（事实更正／新活动／失效链接），写清你依据的链接即可。

## The easy way: a correction, no code

Open one of the issue forms:

- **Fact correction** — something on the page is wrong, out of date, or missing a source.
- **New gathering** — a vigil, march or fundraiser we have not listed.
- **Broken link** — a source, petition or video that no longer loads.

Please include the URL of the source you are going from. You do not need git.

## Editorial rules

These are not style preferences. A pull request that breaks one is sent back however well it
is written.

1. **Every claim carries a source.** A primary source (a prosecutor's statement, a court
   filing, an official page) beats a news report; a report beats an aggregator. For anything
   contested, two independent outlets.
2. **Unverified claims stay out.** If something has one source, say so in the pull request
   and link that source. Silence is better than a rumour on a page like this.
3. **Never name or picture a minor.** No names, no faces, no mugshots, no school, no
   neighbourhood — not even where a headline or a video description names them. Delete
   identifying detail rather than trimming it.
4. **Defendants are presumed innocent.** Describe charges, hearings and rulings, never guilt.
5. **Numbers are reported figures, never our estimates.** Crowd size, donations and signatures
   are written as "according to X, on date". Never add two estimates together, never mix two
   petitions or two fundraisers.
6. **Calm, plain sentences.** No adjectives about the defendants, no calls for violence, no
   speculation about motive, gang affiliation or immigration status.
7. **Bilingual parity.** Every user-visible string needs an English and a Chinese version in
   `src/i18n/strings.ts`, and new timeline entries need both in `src/content/entries.ts`. The
   name is written 梁杰财.
8. **No third-party scripts, trackers, CDNs or web fonts.** YouTube is loaded from
   `youtube-nocookie.com` only after a click. Link previews are fetched at build time.
9. **The page must work with JavaScript off.** Filters are CSS radio buttons, folds are
   `<details>`, deep links are `#id` anchors.
10. **Photos of the people involved are out** unless the family supplied them. Freely licensed
    photos of _places_ (Wikimedia Commons, CC0 or CC BY) are welcome, with credit and licence.

## Code

```bash
npm install
npm run dev        # http://localhost:4321
npm run verify     # prettier, eslint, astro check + tsc, vitest, production build
```

`npm run verify` is exactly what CI runs. Run it before opening a pull request.

| Task                         | Where                                |
| ---------------------------- | ------------------------------------ |
| Add or edit a timeline entry | `src/content/entries.ts`             |
| Attach a video, post or link | `entry.media`, then `npm run media`  |
| A city's gathering           | `src/content/gatherings.ts`          |
| Any other page text          | `src/i18n/strings.ts`                |
| Links (GoFundMe, petition)   | `src/config.ts`                      |
| Look and feel                | `src/styles/` (rules in `DESIGN.md`) |

`npm test` enforces the content rules mechanically: unique ids, valid dates, both languages
filled in, every source `https://`, every attached link carrying a cached preview, the name
written 梁杰财, and a minority of entries marked as key events.

## Pull requests

1. Fork the repository and branch from `main`: `fix/dec-10-hearing-date`.
2. Make the change, run `npm run verify`, commit.
3. Open the pull request against `main`. CI must pass.
4. In the description: what changed, and for any factual change the source you used. Add a
   screenshot for anything visual.
5. A maintainer reviews and squash-merges. Branches are deleted automatically.
6. A maintainer deploys from `main`, so the change is on the site about a minute after the
   merge. Say in the pull request if it is time-sensitive.

Keep pull requests small — one fact, one fix, one city. Big rewrites need an issue first.

## What gets declined

- Photos or video lifted from news outlets or social posts. They are not ours to republish.
- Anything about the defendants beyond their charges.
- Redesigns of the page without agreeing the direction in an issue first.
- Machine-translated Chinese without a fluent check.

## Licence

By contributing you agree that your code is licensed under MIT (`LICENSE`) and your writing
under CC BY-ND 4.0 (`LICENSE-CONTENT.md`). You keep the copyright to what you wrote.
