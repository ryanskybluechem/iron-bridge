import type { Metadata } from "next";
import Link from "next/link";
import { Subpage, SpSection, SpCta } from "../components/Subpage";
import Reveal from "../components/Reveal";
import { buildPageMetadata, ORG_ID, SITE_URL } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Business Tax Reduction Strategies",
  description:
    "Explore the six tax and financial strategy pillars Iron Bridge Solutions models against a forward tax projection: cost segregation, 1031 DSTs, entity design, energy, M&A, and CFO planning.",
  path: "/strategies",
  keywords: [
    "business tax reduction strategies",
    "proactive tax planning strategies",
    "cost segregation",
    "1031 exchange DST",
    "S-Corp entity design",
    "M&A tax strategy",
  ],
});

const strategiesJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Business Tax Reduction Strategies — Iron Bridge Solutions",
  url: `${SITE_URL}/strategies`,
  description:
    "Six proactive tax and financial planning pillars modeled against a single forward tax projection before December 31.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": ORG_ID },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Real Estate + Cost Segregation", url: `${SITE_URL}/strategies/real-estate-cost-seg` },
      { "@type": "ListItem", position: 2, name: "1031 Exchange to DST", url: `${SITE_URL}/strategies/1031-dst` },
      { "@type": "ListItem", position: 3, name: "Entity + Compensation Design", url: `${SITE_URL}/strategies/entity-compensation` },
      { "@type": "ListItem", position: 4, name: "Energy Strategies", url: `${SITE_URL}/strategies/energy-strategies` },
      { "@type": "ListItem", position: 5, name: "M&A + Liquidity Events", url: `${SITE_URL}/strategies/ma-liquidity` },
      { "@type": "ListItem", position: 6, name: "Capital + CFO Strategy", url: `${SITE_URL}/strategies/capital-cfo-strategy` },
    ],
  },
};

export default function Page() {
  return (
    <Subpage
      eyebrow="Strategy spotlights"
      jsonLd={strategiesJsonLd}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Strategies", href: "/strategies" },
      ]}
      title={
        <>
          Where tax planning becomes{" "}
          <em className="serif">execution.</em>
        </>
      }
      lede="We focus on high-impact decisions that must be made before deadlines, not after a return is being prepared. Everything starts with one forward tax projection, and each area below is modeled against it rather than sold as an isolated tactic."
    >
      <SpSection>
        <div className="sp-cards">
          <Reveal delay={0}>
            <Link className="sp-card" href="/strategies/real-estate-cost-seg">
              <span className="sp-card-num">01</span>
              <span className="sp-card-t">Real Estate + Cost Segregation</span>
              <span className="sp-card-d">
                Model acquisitions, placed-in-service timing, cost
                segregation and depreciation before capital is committed.
              </span>
              <span className="sp-card-cta">Read more →</span>
            </Link>
          </Reveal>

          <Reveal delay={60}>
            <Link className="sp-card" href="/strategies/1031-dst">
              <span className="sp-card-num">02</span>
              <span className="sp-card-t">1031 Exchange → DST</span>
              <span className="sp-card-d">
                Coordinate the QI, 45-day identification clock, 180-day
                close and replacement options, including passive DST
                solutions for eligible accredited investors.
              </span>
              <span className="sp-card-cta">Read more →</span>
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <Link className="sp-card" href="/strategies/entity-compensation">
              <span className="sp-card-num">03</span>
              <span className="sp-card-t">Entity + Compensation Design</span>
              <span className="sp-card-d">
                Review ownership, compensation, retirement planning and
                entity structure as one integrated model rather than
                isolated tax tactics.
              </span>
              <span className="sp-card-cta">Read more →</span>
            </Link>
          </Reveal>

          <Reveal delay={180}>
            <Link className="sp-card" href="/strategies/energy-strategies">
              <span className="sp-card-num">04</span>
              <span className="sp-card-t">Energy Strategies</span>
              <span className="sp-card-d">
                Evaluate regulated securities-based energy strategies where
                suitability, tax treatment and investor eligibility align.
              </span>
              <span className="sp-card-cta">Read more →</span>
            </Link>
          </Reveal>

          <Reveal delay={240}>
            <Link className="sp-card" href="/strategies/ma-liquidity">
              <span className="sp-card-num">05</span>
              <span className="sp-card-t">M&amp;A + Liquidity Events</span>
              <span className="sp-card-d">
                Model gain scenarios, entity consequences, real estate,
                charitable and reinvestment decisions before a transaction
                closes.
              </span>
              <span className="sp-card-cta">Read more →</span>
            </Link>
          </Reveal>

          <Reveal delay={300}>
            <Link className="sp-card" href="/strategies/capital-cfo-strategy">
              <span className="sp-card-num">06</span>
              <span className="sp-card-t">Capital + CFO Strategy</span>
              <span className="sp-card-d">
                Tax strategy works best when it fits cash flow, debt,
                liquidity, investment and operating goals. We model the
                whole picture.
              </span>
              <span className="sp-card-cta">Read more →</span>
            </Link>
          </Reveal>
        </div>
      </SpSection>

      <SpSection tone="dark">
        <h2 className="sp-band-title">
          Every strategy starts from{" "}
          <em className="serif">one projection.</em>
        </h2>
        <p className="sp-band-note">
          Each spotlight above is modeled against the same forward{" "}
          <Link href="/process">tax projection</Link>, not priced or pursued
          on its own. See how that plays out in a real engagement in the{" "}
          <Link href="/case-study">case study</Link>.
        </p>
      </SpSection>

      <SpCta />
    </Subpage>
  );
}
