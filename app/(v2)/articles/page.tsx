import Link from "next/link";
import type { Metadata } from "next";
import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";
import { ARTICLES, formatDate } from "./data";
import { buildPageMetadata, ORG_ID, SITE_URL } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Business Tax Strategy Articles, Guides & CFO Frameworks",
  description:
    "Plain-English guides on forward tax projections, cost segregation, 100% bonus depreciation, 1031 DST exchanges, S-Corp compensation, cash flow, and M&A tax planning from Iron Bridge Solutions.",
  path: "/articles",
  keywords: [
    "business tax strategy articles",
    "cost segregation guide",
    "1031 DST tax guide",
    "S-Corp reasonable compensation guide",
    "M&A tax planning articles",
  ],
});

export default function ArticlesIndex() {
  const sorted = [...ARTICLES].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Business Tax Strategy Articles & Guides — Iron Bridge Solutions",
    url: `${SITE_URL}/articles`,
    description:
      "Authoritative guides on proactive tax strategy, real estate depreciation, 1031 DSTs, entity design, cash flow, and M&A.",
    publisher: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: sorted.map((a, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/articles/${a.slug}`,
        name: a.title,
      })),
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Articles", item: `${SITE_URL}/articles` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteNav homeAnchorBase />

      <main className="art-index">
        <header className="art-index-head">
          <div className="container">
            <div className="section-eyebrow">Insights</div>
            <h1 className="art-index-title">
              Tax strategy, <em className="serif">in plain English.</em>
            </h1>
            <p className="art-index-lede">
              Frameworks and arguments we use with clients, distilled. New
              pieces every few weeks; the topics change but the bias is the
              same: clarity over cleverness.
            </p>
          </div>
        </header>

        <div className="container">
          <div className="art-index-list">
            {sorted.map((a) => (
              <Link
                key={a.slug}
                href={`/articles/${a.slug}`}
                className="art-index-row"
              >
                <div className="art-index-meta">
                  <span className="art-index-tag">{a.tag}</span>
                  <span>{formatDate(a.publishedAt)}</span>
                  <span>{a.readTime}</span>
                </div>
                <h2 className="art-index-row-title">{a.title}</h2>
                <p className="art-index-excerpt">{a.excerpt}</p>
                <span className="art-index-cta">
                  Read article{" "}
                  <span aria-hidden="true" className="art-index-arrow">
                    →
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter homeAnchorBase />
    </>
  );
}
