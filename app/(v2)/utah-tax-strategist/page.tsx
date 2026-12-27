import type { Metadata } from "next";
import Link from "next/link";
import {
  Subpage,
  SpSection,
  SpProse,
  SpFacts,
  SpCta,
} from "../components/Subpage";
import Reveal from "../components/Reveal";
import FAQ from "../components/FAQ";
import {
  buildPageMetadata,
  faqJsonLd,
  FIRM,
  ORG_ID,
  SITE_URL,
  type FaqItem,
} from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Utah Tax Strategist for Business Owners | Ogden & Salt Lake City",
  description:
    "Proactive tax strategy, forward projections, Utah PTET SALT cap planning, cost segregation, and 1031 DST guidance from Iron Bridge Solutions in Ogden, Utah, serving the Wasatch Front, Salt Lake City, and Mountain West.",
  path: "/utah-tax-strategist",
  keywords: [
    "Utah tax strategist",
    "Ogden Utah tax strategy firm",
    "Salt Lake City business tax planning",
    "Utah PTET SALT cap workaround",
    "Wasatch Front tax advisor",
    "Mountain West business tax strategist",
  ],
});

const utahFaqs: FaqItem[] = [
  {
    q: "Where is Iron Bridge Solutions located in Utah?",
    a: "Our headquarters is located at 205 26th Street STE 24 in downtown Ogden, Utah (84401). We meet clients in person across Ogden, Salt Lake City, Davis and Weber Counties, Silicon Slopes / Lehi, and Park City, as well as virtually across Utah, the Mountain West, and nationwide.",
  },
  {
    q: "How does the Utah Pass-Through Entity Tax (PTET) election help business owners?",
    a: "Under Utah's Salt and Local Tax (SALT) Parity Act (Utah Code §59-10-1403.2), qualifying Utah S-Corporations and partnerships can elect to pay Utah state income tax at the entity level, creating a federal business deduction that bypasses the individual federal SALT cap, especially valuable for owners above the $500,000 SALT phase-down threshold.",
  },
  {
    q: "Can Iron Bridge work alongside my existing Utah CPA?",
    a: "Yes. Many of our Utah clients keep their existing CPA for annual return preparation while Iron Bridge builds the forward tax projection, models entity, real estate, 1031 DST, and energy strategies, and coordinates execution before December 31. If you prefer one integrated team, Iron Bridge can also handle both planning and preparation.",
  },
  {
    q: "What Utah industries do you work with most?",
    a: "We work heavily with profitable Utah and Mountain West owner-operators across construction and trades, commercial real estate, healthcare and dental practices, manufacturing, distribution, SaaS/professional services, and multi-entity family businesses preparing for growth or a liquidity event.",
  },
];

const utahJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/utah-tax-strategist#service`,
    name: "Proactive Business Tax Strategy in Utah",
    serviceType: "Utah Business Tax Strategy & Forward Tax Projections",
    url: `${SITE_URL}/utah-tax-strategist`,
    description:
      "Forward tax projections, Utah PTET elections, entity and compensation design, cost segregation, 1031 DST exchanges, and M&A tax planning for Utah and Mountain West business owners.",
    provider: { "@id": ORG_ID },
    areaServed: [
      { "@type": "City", name: "Ogden", containedInPlace: { "@type": "State", name: "Utah" } },
      { "@type": "City", name: "Salt Lake City", containedInPlace: { "@type": "State", name: "Utah" } },
      { "@type": "City", name: "Layton", containedInPlace: { "@type": "State", name: "Utah" } },
      { "@type": "City", name: "Lehi", containedInPlace: { "@type": "State", name: "Utah" } },
      { "@type": "City", name: "Provo", containedInPlace: { "@type": "State", name: "Utah" } },
      { "@type": "City", name: "Park City", containedInPlace: { "@type": "State", name: "Utah" } },
      { "@type": "City", name: "St. George", containedInPlace: { "@type": "State", name: "Utah" } },
      { "@type": "State", name: "Utah" },
    ],
  },
  faqJsonLd(utahFaqs),
];

export default function UtahTaxStrategistPage() {
  return (
    <Subpage
      eyebrow="Ogden · Salt Lake City · Wasatch Front · Utah"
      jsonLd={utahJsonLd}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Utah Tax Strategist", href: "/utah-tax-strategist" },
      ]}
      title={
        <>
          Proactive tax strategy for{" "}
          <em className="serif">Utah business owners.</em>
        </>
      }
      lede="Headquartered in Ogden and serving owner-operators across Salt Lake City, the Wasatch Front, Silicon Slopes, Park City, and St. George. Know what you owe before December 31, while Utah and federal strategies are still open."
    >
      <SpSection>
        <SpFacts
          items={[
            { v: "Ogden, UT", l: "205 26th Street STE 24" },
            { v: "$780,938", l: "Mountain West client year-one savings" },
            { v: "$15M+", l: "Client tax savings generated" },
            { v: "Utah PTET", l: "Entity-level SALT workaround modeled" },
          ]}
        />
      </SpSection>

      <SpSection tone="alt">
        <div className="sp-split">
          <div className="sp-split-aside">
            <div className="sp-split-index">01</div>
            <h2 className="sp-split-title">Utah-specific levers we model</h2>
            <p className="sp-split-note">
              Federal rules and Utah state code evaluated together in one
              projection.
            </p>
          </div>
          <SpProse>
            <p>
              High-earning Utah business owners face both top federal marginal
              brackets and Utah&apos;s flat state income tax. When annual
              income crosses $500,000, federal deductions tighten, including
              the SALT cap phase-down, making state-and-federal coordination
              essential before year-end.
            </p>
            <ul>
              <li>
                <strong>Utah Pass-Through Entity Tax (PTET):</strong> Electing
                to pay Utah income tax at the S-Corp or partnership level turns
                a capped personal state tax payment into a full federal
                business deduction. Read our{" "}
                <Link href="/articles/utah-ptet-salt-cap-workaround-guide">
                  Utah PTET guide
                </Link>
                .
              </li>
              <li>
                <strong>Wasatch Front commercial &amp; rental real estate:</strong>{" "}
                Pairing acquisitions or existing warehouses, clinics, and
                multifamily buildings with{" "}
                <Link href="/strategies/real-estate-cost-seg">
                  cost segregation and 100% bonus depreciation
                </Link>{" "}
                before December 31 placed-in-service deadlines.
              </li>
              <li>
                <strong>1031 exchanges for appreciated Utah property:</strong>{" "}
                Coordinating the Qualified Intermediary, 45-day identification
                window, and passive{" "}
                <Link href="/strategies/1031-dst">
                  Delaware Statutory Trust (DST)
                </Link>{" "}
                replacement options when stepping back from active management.
              </li>
              <li>
                <strong>Entity, QBI &amp; cash balance stacking:</strong>{" "}
                Modeling{" "}
                <Link href="/strategies/entity-compensation">
                  S-Corp reasonable compensation, permanent 20% QBI, and
                  qualified retirement plans
                </Link>{" "}
                across single and multi-entity Utah operating groups.
              </li>
              <li>
                <strong>Pre-exit M&amp;A tax planning:</strong> Structuring
                asset vs. equity sales and real estate carve-outs ahead of a{" "}
                <Link href="/strategies/ma-liquidity">
                  business sale or private equity recapitalization
                </Link>
                .
              </li>
            </ul>
          </SpProse>
        </div>

        <div className="sp-split">
          <div className="sp-split-aside">
            <div className="sp-split-index">02</div>
            <h2 className="sp-split-title">Built by Utah operators</h2>
            <p className="sp-split-note">
              Local roots in Ogden with institutional finance, lending, and
              accounting depth.
            </p>
          </div>
          <SpProse>
            <p>
              Co-founders{" "}
              <Link href="/team#david-young">David Young, MBA</Link> and{" "}
              <Link href="/team#david-edwards">David Edwards, MBA</Link> built
              Iron Bridge Solutions in Ogden after seeing how many profitable
              Mountain West owners only discovered their tax bill in March or
              April, long after year-end planning windows had closed.
            </p>
            <p>
              Between commercial loan underwriting ($700M+ across the partners&apos;
              experience), 14 years in public accounting, CFO leadership
              through a private equity exit, real estate development, and
              Series 7 licensing, we model the whole picture, tax, cash flow,
              debt covenants, and exit goals, under one roof. See the math on a
              real Mountain West engagement in our{" "}
              <Link href="/case-study">$780,938 tax savings case study</Link>.
            </p>
          </SpProse>
        </div>
      </SpSection>

      <SpSection>
        <div className="section-head">
          <div className="section-eyebrow">Local office &amp; service area</div>
          <h2 className="section-title">
            Ogden headquarters.{" "}
            <em className="serif">Wasatch Front &amp; nationwide reach.</em>
          </h2>
        </div>
        <div className="sp-table-wrap">
          <table className="sp-table">
            <caption>Iron Bridge Solutions: Utah Office &amp; Coverage</caption>
            <tbody>
              <tr>
                <th scope="row">Headquarters</th>
                <td>
                  {FIRM.streetAddress}, {FIRM.addressLocality},{" "}
                  {FIRM.addressRegion} {FIRM.postalCode}
                </td>
              </tr>
              <tr>
                <th scope="row">Direct partner lines</th>
                <td>
                  David Young: <a href="tel:8013896558">801-389-6558</a> ·
                  David Edwards: <a href="tel:8014996824">801-499-6824</a>
                </td>
              </tr>
              <tr>
                <th scope="row">Utah metro areas served</th>
                <td>
                  Ogden, Layton, Farmington, Salt Lake City, Draper, Lehi
                  (Silicon Slopes), Provo, Park City, Logan, and St. George
                </td>
              </tr>
              <tr>
                <th scope="row">Multi-state &amp; national</th>
                <td>
                  Mountain West (Utah, Idaho, Wyoming, Colorado, Nevada,
                  Arizona) and business owners nationwide via remote projections
                </td>
              </tr>
              <tr>
                <th scope="row">CPA collaboration</th>
                <td>
                  Keep your current Utah CPA (we coordinate directly with them)
                  or transition preparation and planning to Iron Bridge
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </SpSection>

      <SpSection tone="alt">
        <div className="section-head">
          <div className="section-eyebrow">Frequently asked</div>
          <h2 className="section-title">
            Utah tax strategy <em className="serif">questions.</em>
          </h2>
        </div>
        <Reveal>
          <FAQ items={utahFaqs} />
        </Reveal>
      </SpSection>

      <SpCta
        title="Schedule a free Utah tax review"
        body="Meet in Ogden, along the Wasatch Front, or over video. We review your current numbers and tell you plainly whether there is a meaningful planning opportunity before December 31."
        label="Request your free review"
      />
    </Subpage>
  );
}
