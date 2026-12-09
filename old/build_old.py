"""Builds index.html for the Jacky Jie Cai Liang memorial.

Edit ENTRIES below, then run:  python build.py
- `date` is the day of the event (YYYY-MM-DD, or YYYY for undated life events).
- `added` is when the entry was put on the site; visitors who last came
  before that moment see a "New" tag.
- The page is fully rendered here, so the timeline still works with JavaScript off.
"""
from datetime import date
from html import escape
from pathlib import Path

BUILD_TODAY = date(2026, 12, 8)          # where the static "today" line sits without JS
STRIP_START = date(2026, 11, 24)         # date strip range (the 2022 entry sits before a break)
STRIP_END = date(2026, 12, 15)
FLOWER_KEY = "jacky-liang-memorial/flowers"   # shared counter at abacus.jasoncameron.dev
GOFUNDME = "https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway"

CATS = {"life": "His life", "case": "The case", "community": "Community", "officials": "Officials"}

A = "2026-12-08T12:00:00-08:00"  # initial publication

ENTRIES = [
    dict(id="arraignment", date="2026-12-14", cat="case", added=A,
         title="Arraignment and retention hearing for the 17-year-old",
         body="The 17-year-old is scheduled to be arraigned on the upgraded murder indictment in the Youth Part of Brooklyn Supreme Court. "
              "Under New York’s Raise the Age law, a judge also holds a retention hearing to decide whether the case stays in adult court or moves to Family Court. "
              "Prosecutors say they will argue to keep it in adult court.",
         src=[("Brooklyn DA", "https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/"),
              ("NBC New York", "https://www.nbcnewyork.com/news/local/charges-in-chefs-nyc-subway-beating-death-upgraded-to-murder-as-outrage-mounts/6580631/")]),
    dict(id="family-court-dec10", date="2026-12-10", cat="case", added=A,
         title="Family Court date for the 13- and 15-year-old",
         body="The younger boy and the girl are due back in Brooklyn Family Court. Family Court proceedings are confidential under state law, so outcomes may not be made public right away.",
         src=[("NBC New York", "https://www.nbcnewyork.com/news/local/charges-in-chefs-nyc-subway-beating-death-upgraded-to-murder-as-outrage-mounts/6580631/"),
              ("The Straits Times / AP", "https://www.straitstimes.com/world/united-states/17-year-old-boy-indicted-on-murder-charges-in-the-chinese-chefs-new-york-subway-beating-death")]),
    dict(id="fundraiser-8m", date="2026-12-08", cat="community", added=A,
         title="Family fundraiser passes $8 million",
         body="The GoFundMe started by Jacky’s cousin, Jiming Wu, passes $8 million from more than 110,000 donations, and its goal is raised to $9.5 million. "
              "The money is for his wife, his 11-year-old son and his 75-year-old mother, and for medical, travel and living costs. The total changes quickly; the fundraiser page has the current amount.",
         src=[("The National Desk", "https://thenationaldesk.com/news/americas-news-now/deadly-beating-gofundme-for-jacky-liangs-family-surpasses-8m-after-fatal-subway-attack-jie-cai-jacky-liang-chinese-immigrant-train-platform-teenagers-teenage-suspects-children-murder-homicide-death-investigation-true-crime-fundraiser-donatations"),
              ("GoFundMe", GOFUNDME)]),
    dict(id="murder-indictment", date="2026-12-07", cat="case", added=A,
         title="Grand jury indicts the 17-year-old for murder",
         body="A grand jury upgrades the charges against the 17-year-old to second-degree murder, first-degree manslaughter, second-degree attempted murder, first-degree assault and related offenses. "
              "He will be prosecuted in adult court, where second-degree murder carries a maximum of 25 years to life. An indictment is an accusation, not proof of guilt.",
         src=[("AP via PBS", "https://www.pbs.org/newshour/nation/deadly-new-york-subway-beating-sparks-a-protest-from-china"),
              ("NBC News", "https://www.nbcnews.com/news/us-news/charges-17-year-old-subway-attack-brooklyn-chef-upgraded-murder-rcna613351")]),
    dict(id="family-court-dec7", date="2026-12-07", cat="case", added=A,
         title="Youngest suspect faces a murder petition in Family Court",
         body="The boy, who was 12 at the time of the attack and turned 13 on December 3, is charged in Family Court with a top count of second-degree murder and enters a denial through his lawyer. "
              "The judge keeps him and the 15-year-old girl in custody. According to the District Attorney, the maximum in Family Court is about 18 months in juvenile detention.",
         src=[("ABC7 New York", "https://abc7ny.com/post/youngest-suspect-jacky-liang-killing-appear-family-court-outrage-grows/20127441/"),
              ("The Straits Times / AP", "https://www.straitstimes.com/world/united-states/17-year-old-boy-indicted-on-murder-charges-in-the-chinese-chefs-new-york-subway-beating-death")]),
    dict(id="china-protest", date="2026-12-07", cat="officials", added=A,
         title="China’s government lodges a protest",
         body="Foreign Ministry spokesperson Mao Ning says China’s consulate in New York has filed a protest with U.S. authorities and will assist Jacky’s family, and asks that the case be handled fairly under the law.",
         src=[("AP via PBS", "https://www.pbs.org/newshour/nation/deadly-new-york-subway-beating-sparks-a-protest-from-china")]),
    dict(id="vigils", date="2026-12-07", cat="community", added=A,
         title="Vigils and memorials beyond New York",
         body="People gather outside the Brooklyn courthouse with his photo. A candlelight vigil is held in Fort Lee, New Jersey, and a small street memorial is set up in Mountain View, California.",
         src=[("AP via PBS", "https://www.pbs.org/newshour/nation/deadly-new-york-subway-beating-sparks-a-protest-from-china"),
              ("ABC7 San Francisco", "https://abc7news.com/post/bay-area-memorial-mountain-view-honors-chef-jacky-liang-killed-brooklyn-new-york-city-subway-attack/20128665/")]),
    dict(id="visas", date="2026-12-06", cat="officials", added=A,
         title="Visas approved for his family",
         body="Mayor Zohran Mamdani says he asked President Trump by phone to grant visas so Jacky’s relatives in China, including his son and mother, can come to New York, and that the President agreed.",
         src=[("Northwest Asian Weekly", "https://nwasianweekly.com/2026/12/trump-approves-visa-requests-for-family-of-jacky-liang-subway-assault-victim/"),
              ("FOX 5 New York", "https://www.fox5ny.com/news/murder-charges-expected-fatal-brooklyn-subway-beating-trump-grants-visas-victims-family")]),
    dict(id="march", date="2026-12-05", cat="community", added=A,
         title="Thousands march across the Brooklyn Bridge",
         body="A rally at Cadman Plaza becomes a march across the Brooklyn Bridge to City Hall, with a moment of silence for Jacky. "
              "His cousin’s statement reads: “We do not want hatred. We do not want revenge. We want love. We want justice. And we want every ordinary person to have the right to return home safely.”",
         src=[("PIX11", "https://pix11.com/news/local-news/thousands-march-across-brooklyn-bridge-in-memory-of-jacky-liang"),
              ("ABC7", "https://abc30.com/post/family-jacky-jie-cai-liang-joins-brooklyn-new-york-march-chef-dies-subway-attack/20125561/")]),
    dict(id="homicide-ruling", date="2026-12-05", cat="case", added=A,
         title="Death ruled a homicide",
         body="The New York City Medical Examiner rules the death a homicide caused by complications of blunt force injuries to the head. "
              "The District Attorney says there is not yet enough evidence for a hate-crime charge, and that investigators are still reviewing it.",
         src=[("BBC", "https://www.bbc.com/news/articles/cj5y175vxe9ko"),
              ("ABC7", "https://abc30.com/post/family-jacky-jie-cai-liang-joins-brooklyn-new-york-march-chef-dies-subway-attack/20125561/")]),
    dict(id="passing", date="2026-12-04", cat="life", added=A,
         title="Jacky passes away",
         body="After nine days on life support, Jacky is declared brain dead. His family decides to donate his organs “so that he can continue helping others and give the gift of life.”",
         src=[("CBS New York", "https://www.cbsnews.com/newyork/news/liang-jie-cai-brooklyn-subway-beating-victim-dies/"),
              ("GoFundMe", GOFUNDME)]),
    dict(id="first-indictment", date="2026-12-04", cat="case", added=A,
         title="First indictment for attempted murder",
         body="The same day, a grand jury indicts the 17-year-old on a top count of second-degree attempted murder. The District Attorney says his office will seek a murder charge once the medical examiner’s report is complete.",
         src=[("Brooklyn DA", "https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/")]),
    dict(id="mayor-visit", date="2026-12-04", cat="officials", added=A,
         title="Mayor visits the family",
         body="Mayor Mamdani visits Jacky’s family at home to offer condolences on behalf of the city. "
              "“Many New Yorkers finish their shifts late at night and take the train home, just as Jacky did that day. They deserve to make that journey without fear.”",
         src=[("PIX11", "https://pix11.com/news/local-news/thousands-march-across-brooklyn-bridge-in-memory-of-jacky-liang"),
              ("6abc", "https://6abc.com/post/family-jacky-jie-cai-liang-joins-brooklyn-new-york-march-chef-dies-subway-attack/20125561/")]),
    dict(id="second-arrest", date="2026-12-01", cat="case", added=A,
         title="17-year-old arrested",
         body="Police take the 17-year-old into custody and charge him with attempted murder and assault. A 15-year-old girl is also charged with assault; officials say she was involved on the train but not on the platform.",
         src=[("CBS New York", "https://www.cbsnews.com/newyork/news/fort-hamilton-parkway-brooklyn-subway-station-attack-nypd/"),
              ("BBC", "https://www.bbc.com/news/articles/cj5y175vxe9ko")]),
    dict(id="first-arrest", date="2026-11-27", cat="case", added=A,
         title="12-year-old arrested",
         body="Police arrest a 12-year-old boy and charge him with attempted murder and assault. None of the minors has been named.",
         src=[("CBS New York", "https://www.cbsnews.com/newyork/news/fort-hamilton-parkway-brooklyn-subway-station-attack-nypd/")]),
    dict(id="attack", date="2026-11-25", cat="life", added=A,
         title="Attacked on the way home",
         body="Around 9:30 pm, the night before Thanksgiving, Jacky is coming home from his shift at a Cantonese restaurant when he is confronted by teenagers on a D train in Brooklyn. "
              "The confrontation continues onto the Fort Hamilton Parkway platform, where he is beaten and badly injured in the head. He has emergency brain surgery and is kept on life support at Maimonides Medical Center.",
         src=[("BBC", "https://www.bbc.com/news/articles/cj5y175vxe9ko"),
              ("AP via PBS", "https://www.pbs.org/newshour/nation/deadly-new-york-subway-beating-sparks-a-protest-from-china")]),
    dict(id="arrival", date="2022", cat="life", added=A,
         title="Moves to New York",
         body="Jacky leaves Enping, Guangdong, to work as a chef in New York and support his family. He works more than eleven hours a day and studies English in his free time.",
         src=[("BBC", "https://www.bbc.com/news/articles/cj5y175vxe9ko")]),
]

MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()


def short(d):
    if len(d) == 4:
        return d
    y, m, dd = map(int, d.split("-"))
    return f"{MONTHS[m-1]} {dd}"


def long_(d):
    if len(d) == 4:
        return d
    y, m, dd = map(int, d.split("-"))
    return f"{MONTHS[m-1]} {dd}, {y}"


def as_date(d):
    return date(int(d), 1, 1) if len(d) == 4 else date.fromisoformat(d)


def strip_pos(d):
    span = (STRIP_END - STRIP_START).days
    return round(((as_date(d) - STRIP_START).days / span) * 100, 2)


def build():
    entries = sorted(ENTRIES, key=lambda e: as_date(e["date"]), reverse=True)  # newest first; stable within a day

    # ---- timeline list ----
    rows, today_done = [], False
    for e in entries:
        upcoming = as_date(e["date"]) > BUILD_TODAY
        if not upcoming and not today_done:
            rows.append(today_row())
            today_done = True
        rows.append(entry_row(e, upcoming))
    if not today_done:
        rows.append(today_row())

    # ---- date strip: one dot per day ----
    days = {}
    for e in entries:
        days.setdefault(e["date"], []).append(e)
    dots = []
    for d, es in sorted(days.items(), key=lambda kv: as_date(kv[0])):
        cats = " ".join(sorted({x["cat"] for x in es}))
        state = "upcoming" if as_date(d) > BUILD_TODAY else "past"
        titles = "; ".join(x["title"] for x in es)
        label = escape(f"{long_(d)}: {titles}")
        if len(d) == 4:
            dots.append(f'<a class="sdot {state} pre" href="#{es[0]["id"]}-d" data-day="{d}" data-cats="{cats}" title="{label}" aria-label="{label}"></a>')
        else:
            dots.append(f'<a class="sdot {state}" href="#{es[0]["id"]}-d" data-day="{d}" data-cats="{cats}" style="left:{strip_pos(d)}%" title="{label}" aria-label="{label}"></a>')

    radios = "\n  ".join(
        f'<input type="radio" name="tlf" id="f-{k}" class="vh"{" checked" if k == "all" else ""}>'
        for k in ["all", *CATS])
    chips = "\n    ".join(
        f'<label for="f-{k}" class="chip">{v}</label>'
        for k, v in [("all", "All"), *CATS.items()])

    # per-category CSS for the no-JS filter
    css = []
    for k in CATS:
        css.append(f"#f-{k}:checked~.tl .ev:not([data-cat={k}]){{display:none}}")
        css.append(f"#f-{k}:checked~.strip .sdot:not([data-cats~={k}]){{opacity:.25;pointer-events:none}}")
    for k in ["all", *CATS]:
        css.append(f"#f-{k}:checked~.chips label[for=f-{k}]{{background:var(--ink);border-color:var(--ink);color:var(--offwhite)}}")
        css.append(f"#f-{k}:focus-visible~.chips label[for=f-{k}]{{box-shadow:var(--focus);border-color:var(--ink-40)}}")

    html = (Path(__file__).with_name("template.html").read_text(encoding="utf-8")
            .replace("{{SCRIPT}}", Path(__file__).with_name("timeline.js").read_text(encoding="utf-8").rstrip()))
    for k, v in {
        "{{RADIOS}}": radios, "{{CHIPS}}": chips, "{{DOTS}}": "\n      ".join(dots),
        "{{ROWS}}": "\n    ".join(rows), "{{FILTER_CSS}}": "\n".join(css),
        "{{TODAY_POS}}": str(strip_pos(BUILD_TODAY.isoformat())),
        "{{TODAY_LABEL}}": long_(BUILD_TODAY.isoformat()),
        "{{START_LABEL}}": short(STRIP_START.isoformat()), "{{END_LABEL}}": short(STRIP_END.isoformat()),
        "{{STRIP_START}}": STRIP_START.isoformat(), "{{STRIP_END}}": STRIP_END.isoformat(),
        "{{GOFUNDME}}": GOFUNDME,
        "{{FLOWER_KEY}}": FLOWER_KEY,
    }.items():
        html = html.replace(k, v)
    Path(__file__).with_name("index.html").write_text(html, encoding="utf-8")
    print(f"index.html written: {len(entries)} entries, {len(days)} strip dots")


def today_row():
    return (f'<li class="today" aria-label="Today"><span>Today · <time class="today-label">{long_(BUILD_TODAY.isoformat())}</time></span>'
            f'<span class="up-note">Upcoming above</span></li>')


def entry_row(e, upcoming):
    srcs = ", ".join(f'<a href="{escape(u)}" target="_blank" rel="noopener noreferrer">{escape(n)}</a>' for n, u in e["src"])
    state = "upcoming" if upcoming else "past"
    return f'''<li class="ev {state}" data-cat="{e["cat"]}" data-day="{e["date"]}" data-added="{e["added"]}">
      <details>
        <summary><span class="arrow" aria-hidden="true"></span><time datetime="{e["date"]}">{short(e["date"])}</time><span class="title">{escape(e["title"])}</span><span class="new" hidden>New</span><span class="tag">{CATS[e["cat"]]}</span></summary>
        <div class="body" id="{e["id"]}-d">
          <p class="when">{long_(e["date"])}{" · Upcoming" if upcoming else ""}</p>
          <p>{escape(e["body"])}</p>
          <p class="src">Sources: {srcs}</p>
          <a class="btn ghost sm copy" href="#{e["id"]}-d">Link to this update</a>
        </div>
      </details>
    </li>'''



if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1:
        FLOWER_KEY = sys.argv[1]   # e.g. a throwaway key for testing
    build()
