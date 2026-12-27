import type { MetadataRoute } from "next";

const BASE = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ironbridgesolution.com"
).replace(/\/$/, "");

// Only disallow legacy /v1; /v2 and /contact/thanks remain crawlable so
// Google can follow the /v2/* 301 redirects and honor X-Robots-Tag: noindex.
const DISALLOW = ["/v1", "/v1/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: DISALLOW,
      },
      // Explicitly welcome AI search and answer-engine retrieval crawlers for GEO
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "GPTBot",
          "PerplexityBot",
          "ClaudeBot",
          "Claude-SearchBot",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: "/",
        disallow: DISALLOW,
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
    host: BASE,
  };
}
