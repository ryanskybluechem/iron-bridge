import { ARTICLES } from "../(v2)/articles/data";
import { FIRM, SITE_NAME, SITE_URL } from "../(v2)/lib/seo";

export const dynamic = "force-static";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const sorted = [...ARTICLES].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  const lastBuildDate = sorted[0]
    ? new Date(`${sorted[0].updatedAt || sorted[0].publishedAt}T12:00:00Z`).toUTCString()
    : new Date().toUTCString();

  const itemsXml = sorted
    .map((a) => {
      const link = `${SITE_URL}/articles/${a.slug}`;
      const pubDate = new Date(`${a.publishedAt}T12:00:00Z`).toUTCString();
      const author = a.authorName || SITE_NAME;
      return `    <item>
      <title>${escapeXml(a.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(a.tag)}</category>
      <dc:creator>${escapeXml(author)}</dc:creator>
      <description>${escapeXml(a.excerpt)}</description>
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(SITE_NAME)} — Tax Strategy &amp; CFO Insights</title>
    <link>${SITE_URL}/articles</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>${escapeXml(FIRM.description)}</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
