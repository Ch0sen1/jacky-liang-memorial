import type { APIRoute } from "astro";
import { SITE_URL } from "../config";
import { CONTRIBUTE_PAGES, PAGES } from "../i18n";

/** One entry per page pair, with the language alternates Google asks for. */
const PAIRS = [PAGES, CONTRIBUTE_PAGES];

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);
  // index.html is served at the root; listing both would look like two pages to a crawler.
  const url = (file: string) => (file === "index.html" ? `${SITE_URL}/` : `${SITE_URL}/${file}`);
  const urls = PAIRS.map((pair) => ({ en: url(pair.en), zh: url(pair.zh) }));

  const body = urls
    .flatMap(({ en, zh }) =>
      [en, zh].map(
        (loc) => `  <url>
    <loc>${escape(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${escape(en)}" />
    <xhtml:link rel="alternate" hreflang="zh-CN" href="${escape(zh)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escape(en)}" />
  </url>`,
      ),
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
