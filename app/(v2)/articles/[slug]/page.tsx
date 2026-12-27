import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteNav from "../../components/SiteNav";
import SiteFooter from "../../components/SiteFooter";
import SpCtaCard from "../../components/SpCtaCard";
import {
  ARTICLES,
  countArticleWords,
  findArticle,
  formatDate,
  type Block,
} from "../data";
import {
  buildPageMetadata,
  DAVID_EDWARDS_ID,
  DAVID_YOUNG_ID,
  ORG_ID,
  SITE_URL,
} from "../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) return { title: "Article not found" };
  return buildPageMetadata({
    title: article.seoTitle || article.title,
    description: article.excerpt,
    path: `/articles/${article.slug}`,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt || article.publishedAt,
    authors: article.authorName ? [article.authorName] : ["Iron Bridge Solutions"],
    keywords: article.keywords,
    useRouteOgImage: true,
  });
}

function renderBlock(block: Block, i: number) {
  switch (block.type) {
    case "p":
      return (
        <p
          key={i}
          className="art-p"
          dangerouslySetInnerHTML={{ __html: block.html }}
        />
      );
    case "h2":
      return (
        <h2 key={i} className="art-h2">
          {block.text}
        </h2>
      );
    case "list":
      return (
        <ul key={i} className="art-list">
          {block.items.map((item, j) => (
            <li key={j} dangerouslySetInnerHTML={{ __html: item }} />
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote key={i} className="art-quote">
          <span className="art-quote-mark">“</span>
          {block.text}
          {block.attribution && (
            <span className="art-quote-attr">{block.attribution}</span>
          )}
        </blockquote>
      );
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findArticle(slug);
  if (!article) notFound();

  const others = ARTICLES.filter((a) => a.slug !== slug).slice(0, 4);
  const articleUrl = `${SITE_URL}/articles/${article.slug}`;
  const authorHref =
    article.authorId === "david-young"
      ? "/team#david-young"
      : article.authorId === "david-edwards"
        ? "/team#david-edwards"
        : "/team";
  const authorSchemaId =
    article.authorId === "david-young"
      ? DAVID_YOUNG_ID
      : article.authorId === "david-edwards"
        ? DAVID_EDWARDS_ID
        : ORG_ID;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: `${SITE_URL}/opengraph-image`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    articleSection: article.tag,
    ...(article.keywords ? { keywords: article.keywords.join(", ") } : {}),
    wordCount: countArticleWords(article),
    inLanguage: "en-US",
    author: article.authorName
      ? {
          "@type": "Person",
          "@id": authorSchemaId,
          name: article.authorName,
          url: `${SITE_URL}${authorHref}`,
          worksFor: { "@id": ORG_ID },
        }
      : { "@id": ORG_ID },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Iron Bridge Solutions",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/iron-bridge-wordmark.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Articles", item: `${SITE_URL}/articles` },
      { "@type": "ListItem", position: 3, name: article.title, item: articleUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <SiteNav homeAnchorBase />

      <main>
        <article className="art">
          <header className="art-head">
            <div className="container art-head-inner">
              <div className="art-meta">
                <Link href="/articles" className="art-back">
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path
                      d="M10 6H2M5 3L2 6l3 3"
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  All articles
                </Link>
                <span className="art-meta-sep">·</span>
                <span className="art-meta-tag">{article.tag}</span>
                <span className="art-meta-sep">·</span>
                <time dateTime={article.publishedAt}>
                  {formatDate(article.publishedAt)}
                </time>
                <span className="art-meta-sep">·</span>
                <span>{article.readTime}</span>
              </div>

              <h1 className="art-title">{article.title}</h1>

              <p className="art-excerpt">{article.excerpt}</p>

              <p className="art-byline">
                By{" "}
                {article.authorName ? (
                  <Link href={authorHref}>{article.authorName}</Link>
                ) : (
                  "the Iron Bridge Solutions team"
                )}
              </p>
            </div>
          </header>

          <div className="art-body">
            <div className="container art-body-inner">
              {article.body.map((b, i) => renderBlock(b, i))}

              {article.authorBioHtml && (
                <aside className="art-author">
                  <div className="art-author-eyebrow">About the author</div>
                  <p
                    className="art-author-bio"
                    dangerouslySetInnerHTML={{ __html: article.authorBioHtml }}
                  />
                </aside>
              )}

              {article.sources && article.sources.length > 0 && (
                <section className="art-sources">
                  <div className="art-sources-eyebrow">Sources</div>
                  <ol className="art-sources-list">
                    {article.sources.map((s, i) => (
                      <li
                        key={i}
                        dangerouslySetInnerHTML={{ __html: s }}
                      />
                    ))}
                  </ol>
                  <p className="art-disclaimer">
                    This article is for general information only and is not
                    tax, legal, or investment advice. Consult your own advisor
                    about your specific situation.
                  </p>
                </section>
              )}

              <div className="art-cta-card">
                <SpCtaCard
                  title="Want this run on your books?"
                  body="The first review is free. We will look at your current situation, identify the areas worth modeling, and tell you whether there appears to be a meaningful planning opportunity."
                  label="Book a consultation"
                />
              </div>
            </div>
          </div>

          {others.length > 0 && (
            <section className="art-more">
              <div className="container">
                <div className="art-more-head">
                  <span className="art-more-eyebrow">Keep reading</span>
                </div>
                <div className="art-more-grid">
                  {others.map((o) => (
                    <Link
                      key={o.slug}
                      href={`/articles/${o.slug}`}
                      className="art-more-card"
                    >
                      <div className="art-more-tag">{o.tag}</div>
                      <h3 className="art-more-title">{o.title}</h3>
                      <div className="art-more-meta">
                        <span>{o.readTime}</span>
                        <span className="art-more-arrow">→</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}
        </article>
      </main>

      <SiteFooter homeAnchorBase />
    </>
  );
}
