import { ImageResponse } from "next/og";
import { ARTICLES, findArticle, formatDate } from "../data";

export const dynamicParams = false;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export default async function ArticleOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = findArticle(slug);

  const tag = article?.tag ?? "Tax Strategy";
  const title =
    article?.title ??
    "Proactive Tax Strategy & Forward Projections for Business Owners";
  const excerpt =
    article?.excerpt ??
    "Plain-English tax strategy, real estate, 1031 DST, and CFO guides from Iron Bridge Solutions.";
  const author = article?.authorName ?? "Iron Bridge Solutions";
  const date = article ? formatDate(article.publishedAt) : "";
  const readTime = article?.readTime ?? "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(135deg, #0a0e1a 0%, #11151f 62%, #221612 100%)",
          color: "#f5ebdc",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "58px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(245, 235, 220, 0.16)",
            paddingBottom: 22,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 11,
                height: 11,
                borderRadius: 99,
                background: "#d97757",
              }}
            />
            <div
              style={{
                fontSize: 21,
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#f5ebdc",
              }}
            >
              Iron Bridge Solutions
            </div>
          </div>
          <div
            style={{
              fontSize: 16,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#d97757",
              border: "1px solid rgba(217, 119, 87, 0.45)",
              padding: "6px 14px",
              borderRadius: 99,
            }}
          >
            {tag}
          </div>
        </div>

        {/* Center article headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 1020,
          }}
        >
          <div
            style={{
              fontSize: title.length > 68 ? 48 : 56,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.028em",
              color: "#f5ebdc",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 22,
              lineHeight: 1.45,
              color: "rgba(245, 235, 220, 0.72)",
            }}
          >
            {excerpt}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(245, 235, 220, 0.16)",
            paddingTop: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: 19,
              color: "rgba(245, 235, 220, 0.85)",
            }}
          >
            <span style={{ color: "#d97757", fontWeight: 600 }}>{author}</span>
            {date ? (
              <span style={{ color: "rgba(245, 235, 220, 0.45)" }}>·</span>
            ) : null}
            {date ? <span>{date}</span> : null}
            {readTime ? (
              <span style={{ color: "rgba(245, 235, 220, 0.45)" }}>·</span>
            ) : null}
            {readTime ? <span>{readTime}</span> : null}
          </div>
          <div
            style={{
              fontSize: 19,
              color: "rgba(245, 235, 220, 0.7)",
            }}
          >
            ironbridgesolution.com
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
