"""Builds the Jacky Jie Cai Liang memorial in English (index.html) and Chinese (zh.html).

    python build.py                  build both pages
    python build.py --refresh-media  re-fetch link previews (titles, thumbnails) first
    python build.py --test-counters  point the flower/visit counters at throwaway test keys

Source files:
    entries.py      timeline entries (English) + media links per entry
    entries_zh.py   Chinese titles/bodies per entry id, Chinese media titles
    strings.py      all other page text, English and Chinese
    page.html       page skeleton ({{t:key}} = text from strings.py)
    style.css       design (DESIGN.md language, dark by default)
    timeline.js     timeline behaviour        site.js  theme, language, flower, visits, video
    media.py        link-preview fetcher (cache: media.json, thumbnails: media/)
The timeline, filters and links all work with JavaScript off.
"""
import json
import re
import sys
from datetime import date
from html import escape
from pathlib import Path

from entries import ENTRIES, CATS, FLOWER_KEY, GOFUNDME
from entries_zh import CATS_ZH, ZH, MEDIA_ZH
from strings import S
import media

HERE = Path(__file__).parent
BUILD_TODAY = date(2026, 12, 8)      # where the static "today" line sits without JS
STRIP_START = date(2026, 11, 24)     # date strip range (the 2022 entry sits before a break)
STRIP_END = date(2026, 12, 15)
PAGES = {"en": "index.html", "zh": "zh.html"}
MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()

FLOWER_SVG = ('<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2">'
              + "".join(f'<ellipse cx="12" cy="6.2" rx="2.1" ry="4.2" transform="rotate({a} 12 12)"/>' for a in range(0, 360, 45))
              + '<circle cx="12" cy="12" r="2.2"/></g></svg>')


def as_date(d):
    return date(int(d), 1, 1) if len(d) == 4 else date.fromisoformat(d)


def short(d, lang):
    if len(d) == 4:
        return d if lang == "en" else f"{d}年"
    x = as_date(d)
    return f"{MONTHS[x.month-1]} {x.day}" if lang == "en" else f"{x.month}月{x.day}日"


def long_(d, lang):
    if len(d) == 4:
        return d if lang == "en" else f"{d}年"
    x = as_date(d)
    return f"{MONTHS[x.month-1]} {x.day}, {x.year}" if lang == "en" else f"{x.year}年{x.month}月{x.day}日"


def strip_pos(d):
    return round((as_date(d) - STRIP_START).days / (STRIP_END - STRIP_START).days * 100, 2)


class Page:
    def __init__(self, lang, cache):
        self.lang, self.cache = lang, cache
        self.i = 0 if lang == "en" else 1
        self.cats = CATS if lang == "en" else CATS_ZH

    def t(self, key):
        return S[key][self.i]

    def title(self, e):
        return e["title"] if self.lang == "en" else ZH[e["id"]][0]

    def body(self, e):
        return e["body"] if self.lang == "en" else ZH[e["id"]][1]

    # ---------- media cards ----------
    def card(self, m, coverage=False):
        info = self.cache[m["url"]]
        url = escape(info.get("url") or m["url"])
        when = f'<span class="mwhen">{long_(m["date"], self.lang)}</span>' if coverage and m.get("date") else ""
        zh_title = MEDIA_ZH.get(m["url"]) if self.lang == "zh" else None
        ext = 'target="_blank" rel="noopener noreferrer"'
        if info["kind"] == "x":
            caption = f'<span class="mcaption">{escape(zh_title)}</span>' if zh_title else ""
            who = escape(info["author"]) + (f' @{escape(info["handle"])}' if info.get("handle") else "")
            posted = f' · {escape(info["posted"])}' if info.get("posted") else ""
            return (f'<div class="mcard x"><div class="minfo">{when}<span class="mkind">{self.t("m_post")} · X</span>{caption}'
                    f'<blockquote class="mquote">{escape(info["title"])}</blockquote>'
                    f'<span class="mby">{who}{posted}</span>'
                    f'<a class="mlink" href="{url}" {ext}>{self.t("m_open_post")}</a></div></div>')
        if info["kind"] == "instagram":
            caption = f'<span class="mcaption">{escape(zh_title)}</span>' if zh_title else ""
            who = escape(info["author"]) + (f' @{escape(info["handle"])}' if info.get("handle") else "")
            posted = f' · {escape(info["posted"])}' if info.get("posted") else ""
            img = f'<a class="thumb" href="{url}" {ext} tabindex="-1" aria-hidden="true"><img src="{escape(info["thumb"])}" alt="" loading="lazy"></a>' if info.get("thumb") else ""
            return (f'<div class="mcard ig">{img}<div class="minfo">{when}<span class="mkind">{self.t("m_post")} · Instagram</span>{caption}'
                    f'<blockquote class="mquote">{escape(info["title"])}</blockquote>'
                    f'<span class="mby">{who}{posted}</span>'
                    f'<a class="mlink" href="{url}" {ext}>{self.t("m_open_ig")}</a></div></div>')
        title = escape(zh_title or info["title"])
        thumb_img = f'<img src="{escape(info["thumb"])}" alt="" loading="lazy">' if info.get("thumb") else ""
        if info["kind"] == "youtube":
            return (f'<div class="mcard yt" data-yt="{escape(info["id"])}">'
                    f'<a class="thumb" href="{url}" {ext} aria-label="{self.t("m_play")}: {title}">{thumb_img}<span class="play" aria-hidden="true"></span></a>'
                    f'<div class="minfo">{when}<span class="mkind">{self.t("m_video")} · YouTube</span>'
                    f'<a class="mtitle" href="{url}" {ext}>{title}</a><span class="mby">{escape(info["author"])}</span></div></div>')
        return (f'<div class="mcard art"><a class="thumb" href="{url}" {ext} tabindex="-1" aria-hidden="true">{thumb_img}</a>'
                f'<div class="minfo">{when}<span class="mkind">{self.t("m_article")} · {escape(info["provider"])}</span>'
                f'<a class="mtitle" href="{url}" {ext}>{title}</a></div></div>')

    # ---------- timeline ----------
    def entry_row(self, e, upcoming):
        srcs = ", ".join(f'<a href="{escape(u)}" target="_blank" rel="noopener noreferrer">{escape(n)}</a>' for n, u in e["src"])
        cards = "".join(self.card(m) for m in e.get("media", []))
        cards = f'<div class="media-list">{cards}</div>' if cards else ""
        state = "upcoming" if upcoming else "past"
        sep = "：" if self.lang == "zh" else ": "
        return f'''<li class="ev {state}" data-cat="{e["cat"]}" data-day="{e["date"]}" data-added="{e["added"]}">
      <details>
        <summary><span class="arrow" aria-hidden="true"></span><time datetime="{e["date"]}">{short(e["date"], self.lang)}</time><span class="title">{escape(self.title(e))}</span><span class="new" hidden>{self.t("new")}</span><span class="tag">{self.cats[e["cat"]]}</span></summary>
        <div class="body" id="{e["id"]}-d">
          <p class="when">{long_(e["date"], self.lang)}{self.t("upcoming") if upcoming else ""}</p>
          <p>{escape(self.body(e))}</p>
          {cards}
          <p class="src">{self.t("sources")}{sep}{srcs}</p>
          <a class="btn ghost sm copy" href="#{e["id"]}-d">{self.t("link_to")}</a>
        </div>
      </details>
    </li>'''

    def today_row(self):
        return (f'<li class="today" aria-label="{self.t("today")}"><span>{self.t("today")} · <time class="today-label">{long_(BUILD_TODAY.isoformat(), self.lang)}</time></span>'
                f'<span class="up-note">{self.t("upcoming_above")}</span></li>')

    def render(self, entries, coverage):
        rows, done = [], False
        for e in entries:
            up = as_date(e["date"]) > BUILD_TODAY
            if not up and not done:
                rows.append(self.today_row()); done = True
            rows.append(self.entry_row(e, up))
        if not done:
            rows.append(self.today_row())

        days = {}
        for e in entries:
            days.setdefault(e["date"], []).append(e)
        dots = []
        for d, es in sorted(days.items(), key=lambda kv: as_date(kv[0])):
            cats = " ".join(sorted({x["cat"] for x in es}))
            state = "upcoming" if as_date(d) > BUILD_TODAY else "past"
            label = escape(long_(d, self.lang) + ("：" if self.lang == "zh" else ": ") + "; ".join(self.title(x) for x in es))
            where = 'class="sdot %s pre"' % state if len(d) == 4 else f'class="sdot {state}" style="left:{strip_pos(d)}%"'
            dots.append(f'<a {where} href="#{es[0]["id"]}-d" data-day="{d}" data-cats="{cats}" title="{label}" aria-label="{label}"></a>')

        radios = "\n    ".join(f'<input type="radio" name="tlf" id="f-{k}" class="vh"{" checked" if k == "all" else ""}>' for k in ["all", *CATS])
        chips = "\n      ".join(f'<label for="f-{k}" class="chip">{v}</label>' for k, v in [("all", self.t("all")), *self.cats.items()])
        css = []
        for k in CATS:
            css.append(f"#f-{k}:checked~.tl .ev:not([data-cat={k}]){{display:none}}")
            css.append(f"#f-{k}:checked~.strip .sdot:not([data-cats~={k}]){{opacity:.25;pointer-events:none}}")
        for k in ["all", *CATS]:
            css.append(f"#f-{k}:checked~.chips label[for=f-{k}]{{background:var(--ink);border-color:var(--ink);color:var(--offwhite)}}")
            css.append(f"#f-{k}:focus-visible~.chips label[for=f-{k}]{{box-shadow:var(--focus);border-color:var(--ink-40)}}")

        style = (HERE / "style.css").read_text(encoding="utf-8").replace("{{FILTER_CSS}}", "\n".join(css))
        ns = FLOWER_KEY.split("/")[0]
        i18n = {k: self.t(k) for k in ["copy", "copied", "inbar", "upcoming", "fl_laid", "fl_one", "fl_many", "fl_na", "fl_err",
                                       "visits_one", "visits_many", "th_to_light", "th_to_dark"]}
        i18n.update(locale=self.t("html_lang"), other="zh" if self.lang == "en" else "en",
                    flower_key=FLOWER_KEY, visit_key=f"{ns}/visits")
        date_fn = ("(y, m, d) => `${'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ')[m - 1]} ${d}, ${y}`"
                   if self.lang == "en" else "(y, m, d) => `${y}年${m}月${d}日`")

        html = (HERE / "page.html").read_text(encoding="utf-8")
        for k, v in {
            "{{CSS}}": style,
            "{{TIMELINE_JS}}": (HERE / "timeline.js").read_text(encoding="utf-8").rstrip(),
            "{{SITE_JS}}": (HERE / "site.js").read_text(encoding="utf-8").rstrip(),
            "{{I18N}}": f"Object.assign({json.dumps(i18n, ensure_ascii=False)}, {{date: {date_fn}}})",
            "{{RADIOS}}": radios, "{{CHIPS}}": chips, "{{DOTS}}": "\n        ".join(dots),
            "{{ROWS}}": "\n      ".join(rows), "{{COVERAGE}}": "\n      ".join(coverage),
            "{{TODAY_POS}}": str(strip_pos(BUILD_TODAY.isoformat())),
            "{{YEAR_LABEL}}": short("2022", self.lang), "{{END_LABEL}}": short(STRIP_END.isoformat(), self.lang),
            "{{STRIP_START}}": STRIP_START.isoformat(), "{{STRIP_END}}": STRIP_END.isoformat(),
            "{{GOFUNDME}}": GOFUNDME, "{{FLOWER_SVG}}": FLOWER_SVG,
            "{{LANG}}": self.lang, "{{OTHER_PAGE}}": PAGES["zh" if self.lang == "en" else "en"],
        }.items():
            html = html.replace(k, v)
        html = re.sub(r"\{\{t:(\w+)\}\}", lambda m: self.t(m.group(1)), html)
        left = re.findall(r"\{\{[^}]+\}\}", html)
        assert not left, f"unfilled placeholders: {left}"
        return html


def build(refresh=False):
    missing = [e["id"] for e in ENTRIES if e["id"] not in ZH]
    assert not missing, f"entries_zh.py is missing translations for: {missing}"
    entries = sorted(ENTRIES, key=lambda e: as_date(e["date"]), reverse=True)   # newest first

    all_media = [m for e in entries for m in e.get("media", [])]
    cache = media.load([m["url"] for m in all_media], refresh=refresh)
    seen, cov_media = set(), []
    for m in sorted(all_media, key=lambda m: m.get("date", ""), reverse=True):
        if m["url"] not in seen:
            seen.add(m["url"]); cov_media.append(m)

    for lang, name in PAGES.items():
        p = Page(lang, cache)
        html = p.render(entries, [p.card(m, coverage=True) for m in cov_media])
        (HERE / name).write_text(html, encoding="utf-8")
    print(f"built {', '.join(PAGES.values())}: {len(entries)} entries, {len(cov_media)} media cards")


if __name__ == "__main__":
    if "--test-counters" in sys.argv:
        FLOWER_KEY = "jl-memorial-devtest/flowers3"
    build(refresh="--refresh-media" in sys.argv)
