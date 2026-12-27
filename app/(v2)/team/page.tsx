import type { Metadata } from "next";
import Link from "next/link";
import { Subpage, SpSection, SpProse, SpCta } from "../components/Subpage";
import TeamPortrait from "../components/TeamPortrait";
import Reveal from "../components/Reveal";
import { buildPageMetadata, ORG_ID, PARTNER_SCHEMAS, SITE_URL } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tax Strategists & Leadership Team",
  description:
    "Meet David Young, MBA and David Edwards, MBA, the managing partners leading Iron Bridge Solutions in Ogden, Utah across tax strategy, real estate, M&A, lending, and CFO advisory.",
  path: "/team",
  keywords: [
    "David Young Iron Bridge Solutions",
    "David Edwards Iron Bridge Solutions",
    "Ogden Utah tax strategists",
    "business tax planning team Utah",
  ],
});

const teamJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      name: "Iron Bridge Solutions Leadership & Team",
      url: `${SITE_URL}/team`,
      about: { "@id": ORG_ID },
      mainEntity: [
        { "@id": PARTNER_SCHEMAS.davidYoung["@id"] },
        { "@id": PARTNER_SCHEMAS.davidEdwards["@id"] },
      ],
    },
    PARTNER_SCHEMAS.davidYoung,
    PARTNER_SCHEMAS.davidEdwards,
    {
      "@type": "Person",
      "@id": `${SITE_URL}/team#jamie-rawley`,
      name: "Jamie Rawley",
      jobTitle: "Staff Accountant",
      image: `${SITE_URL}/team/jamie-rawley.jpg`,
      worksFor: { "@id": ORG_ID },
      description:
        "Staff Accountant at Iron Bridge Solutions with over 27 years of bookkeeping and tax preparation experience for individuals and small businesses.",
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/team#ashlynn-young`,
      name: "Ashlynn Young",
      jobTitle: "Executive Assistant",
      image: `${SITE_URL}/team/ashlynn-young.jpg`,
      worksFor: { "@id": ORG_ID },
      description:
        "Executive Assistant at Iron Bridge Solutions supporting accounting, QuickBooks, real estate, tax reporting, and operations.",
    },
  ],
};

export default function TeamPage() {
  return (
    <Subpage
      eyebrow="The team"
      jsonLd={teamJsonLd}
      title={
        <>
          Operators first. Strategy built around{" "}
          <em className="serif">real businesses.</em>
        </>
      }
      lede="Iron Bridge combines tax, finance, transaction, real estate, and capital experience to solve the issues that sit between traditional professional silos."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Team", href: "/team" },
      ]}
    >
      <SpSection>
        <h2 className="team-group-title">Managing Partners</h2>
        <div className="sp-cards">
          <Reveal delay={0}>
            <div className="team-card" id="jamie-rawley">
              <TeamPortrait
                src="/team/david-young.jpg"
                name="David Young, MBA"
                role="Managing Partner"
                tone="copper"
                priority
              />
              <div className="team-info">
                <div className="team-role">Managing Partner &middot; Co-Founder</div>
                <h3 className="team-name">David Young, MBA</h3>
                <p className="team-bio">
                  David helps business owners legally reduce taxes, eliminate
                  tax surprises, and keep more of the money they earn. He
                  began his career underwriting more than $600 million in
                  commercial loans, worked on major acquisitions for the U.S.
                  Air Force, later founded and scaled an energy company that
                  generated more than $75 million in sales, and has owned and
                  developed real estate. After being hit with a significant
                  and unexpected tax bill of his own, he co-founded Iron
                  Bridge to change how owners see the number.
                </p>
                <div className="team-meta" style={{ flexDirection: "column", alignItems: "flex-start", gap: "12px" }}>
                  <Link href="/contact" className="btn btn-primary">
                    Request a call &rarr;
                  </Link>
                  <a href="mailto:dyoung@ironbridgesolution.com">
                    dyoung@ironbridgesolution.com
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="team-card" id="david-edwards">
              <TeamPortrait
                src="/team/david-edwards.jpg"
                name="David Edwards, MBA"
                role="Managing Partner"
                tone="steel"
                priority
              />
              <div className="team-info">
                <div className="team-role">Managing Partner &middot; Co-Founder</div>
                <h3 className="team-name">David Edwards, MBA</h3>
                <p className="team-bio">
                  A tax strategist with an MBA, focused on helping business
                  owners legally reduce taxes, improve financial efficiency,
                  and make better decisions with the capital they keep.
                  Fourteen years in public accounting covering businesses
                  representing more than $4 billion in revenue, roughly $200
                  million in client financing, and more than $150 million in
                  M&amp;A, then CFO for a client through growth and a sale to
                  a private equity group. Series 7 licensed.
                </p>
                <div className="team-meta" style={{ flexDirection: "column", alignItems: "flex-start", gap: "12px" }}>
                  <Link href="/contact" className="btn btn-primary">
                    Request a call &rarr;
                  </Link>
                  <a href="mailto:dedwards@ironbridgesolution.com">
                    dedwards@ironbridgesolution.com
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </SpSection>

      <SpSection>
        <h2 className="team-group-title">The team</h2>
        <div className="sp-cards">
          <Reveal delay={0}>
            <div className="team-card" id="jamie-rawley">
              <TeamPortrait
                src="/team/jamie-rawley.jpg"
                name="Jamie Rawley"
                role="Staff Accountant"
                tone="sand"
              />
              <div className="team-info">
                <div className="team-role">Staff Accountant</div>
                <h3 className="team-name">Jamie Rawley</h3>
                <p className="team-bio">
                  Jamie has spent more than 27 years keeping books and
                  preparing taxes for individuals and small businesses, but
                  her background runs deeper than the ledger. She spent five
                  years in accounting and supervision at Zions Bank, 13 years
                  training and leading teams at Smith&apos;s Food and Drug and
                  Mrs. Fields Cookies, and 11 years in Corporate Sales at Mrs.
                  Fields. Outside the office, Jamie is a mom of three and a
                  committed traveler, camper, and water-sports enthusiast. If
                  she is not at her desk, there is a good chance she is on a
                  lake somewhere.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="team-card" id="ashlynn-young">
              <TeamPortrait
                src="/team/ashlynn-young.jpg"
                name="Ashlynn Young"
                role="Executive Assistant"
                tone="sand"
              />
              <div className="team-info">
                <div className="team-role">Executive Assistant</div>
                <h3 className="team-name">Ashlynn Young</h3>
                <p className="team-bio">
                  Ashlynn has worked for Iron Bridge Solutions for three
                  years, helping manage accounting and day-to-day operations
                  while completing her bachelor&apos;s degree in accounting at
                  Weber State University. She has experience across a wide
                  range of accounting, real estate, tax, and administrative
                  functions, including accounts payable and receivable,
                  invoicing, QuickBooks, financial reporting and projections,
                  scheduling, and email management. Outside the office,
                  Ashlynn enjoys hiking, traveling, shopping, attending
                  concerts, RZR riding, and going to the movies. She is
                  happiest in the mountains or near a beach or lake.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </SpSection>

      <SpSection tone="alt">
        <div className="sp-split">
          <div className="sp-split-aside">
            <h2 className="sp-split-title">The firm</h2>
            <p className="sp-split-note">
              Ogden, Utah. Founded by two partners who work across
              professional lines instead of handing clients between them.
            </p>
          </div>
          <SpProse>
            <p>
              Iron Bridge Solutions is based in Ogden, Utah, at 205 26th
              Street STE 24. The firm was founded by David Young and David
              Edwards after David Young was hit with a significant and
              unexpected tax bill of his own, one that a purely reactive
              relationship with a CPA had not caught in time. That
              experience is why{" "}
              <Link href="/about">
                Iron Bridge starts every engagement with a forward tax
                projection
              </Link>
              , while there is still time to do something about it.
            </p>
            <p>
              The two partners bring tax, finance, transaction, real estate,
              and capital experience together under one roof, by design.
              Many of the issues that cost business owners the most money do
              not live neatly inside a single professional lane. A tax
              question is often also a financing question, or a real estate
              question, or a question about how much of a person&apos;s net
              worth is tied up in one company. Iron Bridge works across
              those lines rather than handing a client off between
              specialists who never talk to each other, the same sequence
              laid out on the <Link href="/process">process page</Link>.
            </p>
            <p>
              Iron Bridge works with business owners, and it does not
              require anyone to fire their existing CPA. If that
              relationship is working, Iron Bridge can work alongside it,
              coordinating projections and strategy. If it is not, Iron
              Bridge can step in as the integrated tax team instead. Either
              way, the objective stays the same: save money, make money, and
              diversify the risk of having too much tied up in one place,
              the same approach behind the{" "}
              <Link href="/case-study">case study</Link> on this site.
            </p>
            <p>
              The best way to find out what that looks like for your
              business is a direct conversation. Use the button above to
              request a call with David Young or David Edwards.
            </p>
          </SpProse>
        </div>
      </SpSection>

      <SpCta />
    </Subpage>
  );
}
