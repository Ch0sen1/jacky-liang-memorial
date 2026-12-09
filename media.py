"""Fetch link-preview data for media URLs and cache it in media.json.

YouTube and X use their public oEmbed endpoints; other pages use Open Graph tags.
Thumbnails are downloaded into media/ so the page never hotlinks third parties.
Run directly to refresh everything:  python media.py --refresh
"""
import html
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

HERE = Path(__file__).parent
CACHE = HERE / "media.json"
THUMBS = HERE / "media"
UA = {"User-Agent": "Mozilla/5.0 (memorial-site link preview)"}


def _get(url, timeout=20):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def kind_of(url):
    host = urllib.parse.urlparse(url).netloc.lower()
    if "youtube.com" in host or "youtu.be" in host:
        return "youtube"
    if host.endswith("x.com") or host.endswith("twitter.com"):
        return "x"
    if host.endswith("instagram.com"):
        return "instagram"
    return "article"


def youtube_id(url):
    u = urllib.parse.urlparse(url)
    if "youtu.be" in u.netloc:
        return u.path.strip("/").split("/")[0]
    if u.path.startswith("/shorts/") or u.path.startswith("/embed/"):
        return u.path.split("/")[2]
    return urllib.parse.parse_qs(u.query).get("v", [""])[0]


def slug(url):
    return re.sub(r"[^a-zA-Z0-9]+", "-", url.split("://", 1)[-1]).strip("-")[-60:]


def _save_thumb(img_url, name):
    if not img_url:
        return None
    THUMBS.mkdir(exist_ok=True)
    path = THUMBS / f"{name}.jpg"
    try:
        path.write_bytes(_get(img_url))
        return f"media/{path.name}"
    except Exception as e:  # thumbnail is optional
        print(f"  thumbnail failed for {name}: {e}")
        return None


def fetch(url):
    k = kind_of(url)
    if k == "youtube":
        vid = youtube_id(url)
        j = json.loads(_get("https://www.youtube.com/oembed?format=json&url=" + urllib.parse.quote(url, safe="")))
        thumb = _save_thumb(f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg", f"yt-{vid}")
        return dict(kind=k, url=url, id=vid, title=j["title"], author=j["author_name"], provider="YouTube", thumb=thumb)
    if k == "x":
        j = json.loads(_get("https://publish.twitter.com/oembed?omit_script=1&dnt=true&url=" + urllib.parse.quote(url, safe="")))
        body = re.search(r"<p[^>]*>(.*?)</p>", j["html"], re.S)
        text = re.sub(r"<br\s*/?>", "\n", body.group(1)) if body else ""
        text = html.unescape(re.sub(r"<[^>]+>", "", text)).strip()
        text = re.sub(r"\s*pic\.twitter\.com/\S+$", "", text)
        date = re.findall(r">([A-Z][a-z]+ \d{1,2}, \d{4})</a>", j["html"])
        handle = urllib.parse.urlparse(j["author_url"]).path.strip("/")
        return dict(kind=k, url=j.get("url", url), title=text, author=j["author_name"], handle=handle,
                    provider="X", posted=date[-1] if date else "")
    # generic article / Instagram: Open Graph
    if k == "instagram":
        # Instagram only serves Open Graph tags to link-preview crawlers
        req = urllib.request.Request(url, headers={"User-Agent": "facebookexternalhit/1.1"})
        with urllib.request.urlopen(req, timeout=20) as r:
            page = r.read().decode("utf-8", "replace")
    else:
        page = _get(url).decode("utf-8", "replace")

    def og(prop):
        m = re.search(rf'<meta[^>]+(?:property|name)=["\']{prop}["\'][^>]+content=["\']([^"\']*)', page, re.I) or \
            re.search(rf'<meta[^>]+content=["\']([^"\']*)["\'][^>]+(?:property|name)=["\']{prop}["\']', page, re.I)
        return html.unescape(m.group(1)).strip() if m else ""
    if k == "instagram":
        ogt = og("og:title")                       # 'MC Jin on Instagram: "caption"'
        author, _, cap = ogt.partition(" on Instagram: ")
        desc = og("og:description")                # '392K likes, 0 comments - handle on December 6, 2026: "..."'
        mm = re.search(r" - (\S+) on ([A-Z][a-z]+ \d{1,2}, \d{4})", desc)
        thumb = _save_thumb(og("og:image"), "ig-" + slug(url))
        return dict(kind=k, url=url, title=cap.strip().strip('"“”'), author=author.strip(),
                    handle=mm.group(1) if mm else "", posted=mm.group(2) if mm else "", provider="Instagram", thumb=thumb)
    title = og("og:title") or html.unescape(re.search(r"<title>(.*?)</title>", page, re.S | re.I).group(1)).strip()
    site = og("og:site_name") or urllib.parse.urlparse(url).netloc.replace("www.", "")
    thumb = _save_thumb(og("og:image"), "pg-" + slug(url))
    return dict(kind=k, url=url, title=title, author=site, provider=site, thumb=thumb)


def load(urls, refresh=False):
    cache = json.loads(CACHE.read_text(encoding="utf-8")) if CACHE.exists() else {}
    changed = False
    for u in urls:
        if refresh or u not in cache:
            try:
                print(f"fetching {u}")
                cache[u] = fetch(u)
                changed = True
            except Exception as e:
                print(f"  failed: {e}")
                if u not in cache:
                    cache[u] = dict(kind=kind_of(u), url=u, title=u, author="", provider=urllib.parse.urlparse(u).netloc, thumb=None,
                                    id=youtube_id(u) if kind_of(u) == "youtube" else None)
    if changed:
        CACHE.write_text(json.dumps(cache, ensure_ascii=False, indent=1), encoding="utf-8")
    return cache


if __name__ == "__main__":
    from entries import ENTRIES
    urls = [m["url"] for e in ENTRIES for m in e.get("media", [])]
    load(urls, refresh="--refresh" in sys.argv)
