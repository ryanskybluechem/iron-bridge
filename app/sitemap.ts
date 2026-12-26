import type { MetadataRoute } from "next";
import { ARTICLES } from "./(v2)/articles/data";

const BASE = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.ironbridgesolution.com"
).replace(/\/$/, "");

const SITE_UPDATED = new Date("2026-12-25");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
    lastModified?: Date;
  }> = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/strategies", changeFrequency: "weekly", priority: 0.9 },
    { path: "/strategies/real-estate-cost-seg", changeFrequency: "monthly", priority: 0.9 },
    { path: "/strategies/1031-dst", changeFrequency: "monthly", priority: 0.9 },
    { path: "/strategies/entity-compensation", changeFrequency: "monthly", priority: 0.9 },
    { path: "/strategies/ma-liquidity", changeFrequency: "monthly", priority: 0.9 },
    { path: "/strategies/energy-strategies", changeFrequency: "monthly", priority: 0.85 },
    { path: "/strategies/capital-cfo-strategy", changeFrequency: "monthly", priority: 0.85 },
    { path: "/case-study", changeFrequency: "monthly", priority: 0.85 },
    { path: "/utah-tax-strategist", changeFrequency: "monthly", priority: 0.9 },
    { path: "/glossary", changeFrequency: "monthly", priority: 0.8 },
    { path: "/process", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tools", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tools/tax-projection", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tools/entity-comparator", changeFrequency: "monthly", priority: 0.8 },
    { path: "/tools/cash-flow-runway", changeFrequency: "monthly", priority: 0.8 },
    { path: "/articles", changeFrequency: "weekly", priority: 0.8 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/team", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.75 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3, lastModified: new Date("2026-08-28") },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3, lastModified: new Date("2026-08-28") },
    { path: "/accessibility", changeFrequency: "yearly", priority: 0.3, lastModified: new Date("2026-08-28") },
  ];

  const articleEntries: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${BASE}/articles/${article.slug}`,
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    ...staticRoutes.map((r) => ({
      url: `${BASE}${r.path || "/"}`,
      lastModified: r.lastModified || SITE_UPDATED,
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...articleEntries,
  ];
}
