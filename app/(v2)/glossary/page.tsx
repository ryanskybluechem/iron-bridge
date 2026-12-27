import type { Metadata } from "next";
import Link from "next/link";
import { Subpage, SpSection, SpCta } from "../components/Subpage";
import { buildPageMetadata, ORG_ID, SITE_URL } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Business Tax Strategy Glossary | Key Terms & IRS Rules",
  description:
    "Plain-English definitions of 18 core business tax planning terms, cost segregation, 100% bonus depreciation, 1031 DST, Form 3115, Section 199A QBI, reasonable compensation, Utah PTET, and M&A deal terms.",
  path: "/glossary",
  keywords: [
    "tax strategy glossary",
    "cost segregation definition",
    "Delaware Statutory Trust definition",
    "Form 3115 definition",
    "Section 199A QBI definition",
    "Utah PTET definition",
  ],
});

interface GlossaryEntry {
  id: string;
  category: string;
  term: string;
  definition: string;
  href: string;
  linkLabel: string;
}

const TERMS: GlossaryEntry[] = [
  {
    id: "forward-tax-projection",
    category: "Core Planning",
    term: "Forward Tax Projection",
    definition:
      "A decision model built while the tax year is still open, combining prior returns, year-to-date financials, entity structure, and expected income, to quantify what you are on track to owe before December 31 deadlines lock in.",
    href: "/tools/tax-projection",
    linkLabel: "Try the Tax Projection Timeline",
  },
  {
    id: "cost-segregation-study",
    category: "Real Estate",
    term: "Cost Segregation Study",
    definition:
      "An engineering-based tax analysis that separates components of a commercial (39-year) or residential rental (27.5-year) building into 5- and 7-year personal property and 15-year land improvements to accelerate MACRS depreciation.",
    href: "/strategies/real-estate-cost-seg",
    linkLabel: "Explore Real Estate + Cost Segregation",
  },
  {
    id: "bonus-depreciation",
    category: "Real Estate",
    term: "Bonus Depreciation (IRC §168(k))",
    definition:
      "Additional first-year depreciation allowing businesses and real estate owners to immediately expense up to 100% (permanently restored under the July 2025 One Big Beautiful Bill Act) of qualifying property with a MACRS recovery period of 20 years or less.",
    href: "/articles/cost-segregation-bonus-depreciation-guide",
    linkLabel: "Read the 2026 Bonus Depreciation Guide",
  },
  {
    id: "placed-in-service",
    category: "Real Estate",
    term: "Placed in Service",
    definition:
      "The IRS milestone when property is ready and available for its specifically assigned business or rental function. Depreciation starts on the placed-in-service date, not the closing or contract date, and must occur by December 31 to count for that tax year.",
    href: "/strategies/real-estate-cost-seg",
    linkLabel: "See Placed-in-Service Rules",
  },
  {
    id: "form-3115-look-back",
    category: "Real Estate",
    term: "Look-Back Cost Segregation (IRS Form 3115)",
    definition:
      "A change in accounting method filed on Form 3115 that allows an owner of previously acquired real estate to claim missed accelerated depreciation as a single Section 481(a) catch-up adjustment in the current tax year without amending prior returns.",
    href: "/articles/cost-segregation-bonus-depreciation-guide",
    linkLabel: "Read How Form 3115 Works",
  },
  {
    id: "reps-real-estate-professional",
    category: "Real Estate",
    term: "Real Estate Professional Status (REPS)",
    definition:
      "An IRC §469(c)(7) classification for taxpayers who spend more than 750 hours per year, and more than half of their total personal services time, in real property trades or businesses, allowing qualifying rental losses to offset active income.",
    href: "/articles/cost-segregation-bonus-depreciation-guide",
    linkLabel: "See Active vs. Passive Loss Pathways",
  },
  {
    id: "self-rental-grouping",
    category: "Real Estate",
    term: "Self-Rental Grouping Election",
    definition:
      "A formal IRC §469 election grouping a building-owning LLC with the commonly owned active operating business that leases it, enabling real estate depreciation losses to offset active business income.",
    href: "/strategies/real-estate-cost-seg",
    linkLabel: "Explore Real Estate Tax Strategy",
  },
  {
    id: "1031-like-kind-exchange",
    category: "1031 & DST",
    term: "1031 Like-Kind Exchange (IRC §1031)",
    definition:
      "A tax-deferral transaction allowing real estate investors to defer federal and state capital gains and depreciation recapture by reinvesting sale proceeds into like-kind investment or business-use real estate within strict IRS timelines.",
    href: "/strategies/1031-dst",
    linkLabel: "Explore 1031 Exchange → DST",
  },
  {
    id: "qualified-intermediary",
    category: "1031 & DST",
    term: "Qualified Intermediary (QI)",
    definition:
      "An independent third party required in a deferred 1031 exchange to hold relinquished property sale proceeds and acquire replacement property on the taxpayer's behalf. Engaging a QI before closing prevents constructive receipt.",
    href: "/articles/1031-exchange-dst-deadlines-guide",
    linkLabel: "Read the 1031 Rules & Clocks Guide",
  },
  {
    id: "45-day-180-day-deadlines",
    category: "1031 & DST",
    term: "45-Day Identification & 180-Day Closing Clocks",
    definition:
      "Two concurrent, non-extendable IRS calendar deadlines running from the closing date of a relinquished 1031 property: 45 days to identify replacement property in writing to the QI, and 180 days to close the acquisition.",
    href: "/strategies/1031-dst",
    linkLabel: "See 1031 Timeline Coordination",
  },
  {
    id: "delaware-statutory-trust",
    category: "1031 & DST",
    term: "Delaware Statutory Trust (DST)",
    definition:
      "A legal trust entity recognized under IRS Revenue Ruling 2004-86 as eligible 1031 replacement real estate. DSTs allow eligible accredited investors to own fractional, passive interests in institutional commercial real estate through licensed representatives.",
    href: "/strategies/1031-dst",
    linkLabel: "Learn Where a DST Fits",
  },
  {
    id: "reasonable-compensation",
    category: "Entity & Comp",
    term: "S-Corp Reasonable Compensation",
    definition:
      "The IRS-mandated W-2 salary an S-Corporation shareholder-employee must pay themselves for services performed before taking payroll-tax-free K-1 distributions, benchmarked against role duties, time spent, industry data, and company earnings.",
    href: "/articles/s-corp-reasonable-compensation-qbi-retirement",
    linkLabel: "Read S-Corp Comp, QBI & Retirement Guide",
  },
  {
    id: "section-199a-qbi",
    category: "Entity & Comp",
    term: "Qualified Business Income Deduction (IRC §199A)",
    definition:
      "A permanent federal tax deduction of up to 20% of qualified pass-through business income for eligible sole proprietorships, partnerships, and S-Corporations, subject to W-2 wage and qualified property limits above statutory income thresholds.",
    href: "/strategies/entity-compensation",
    linkLabel: "Explore Entity + Compensation Design",
  },
  {
    id: "cash-balance-plan",
    category: "Entity & Comp",
    term: "Cash Balance Pension Plan",
    definition:
      "A hybrid defined-benefit retirement plan frequently layered on top of a 401(k) and profit-sharing plan to allow high-earning, often older business owners to make substantial tax-deductible retirement contributions tied to W-2 wages.",
    href: "/articles/s-corp-reasonable-compensation-qbi-retirement",
    linkLabel: "See How Retirement Plans Stack",
  },
  {
    id: "pass-through-entity-tax-ptet",
    category: "State & Local",
    term: "Pass-Through Entity Tax (PTET)",
    definition:
      "An optional state-level election (including Utah's SALT Parity Act) allowing an S-Corporation or partnership to pay state income tax directly at the business level, creating a federal business deduction that bypasses the individual SALT cap.",
    href: "/articles/utah-ptet-salt-cap-workaround-guide",
    linkLabel: "Read the Utah PTET Guide",
  },
  {
    id: "asset-sale-vs-stock-sale",
    category: "M&A & Exits",
    term: "Asset Sale vs. Stock Sale",
    definition:
      "The two primary ways a business is sold. Buyers generally prefer asset sales for stepped-up depreciation basis; sellers often realize lower tax rates (capital gains vs. ordinary recapture and C-Corp double tax) in a stock or equity sale.",
    href: "/articles/asset-sale-vs-stock-sale-business-exit-taxes",
    linkLabel: "Read Asset Sale vs. Stock Sale Guide",
  },
  {
    id: "quality-of-earnings",
    category: "M&A & Exits",
    term: "Quality of Earnings (QoE)",
    definition:
      "An independent buyer- or seller-commissioned financial diligence review examining revenue quality, customer concentration, accrual accounting accuracy, working capital, and the validity of EBITDA addbacks before a business sale closes.",
    href: "/articles/what-buyers-actually-look-at",
    linkLabel: "Read What Buyers Look At in Your Books",
  },
  {
    id: "regulated-energy-strategies",
    category: "Energy & Securities",
    term: "Regulated Securities-Based Energy Strategies",
    definition:
      "Domestic energy investments offered as regulated securities exclusively to eligible accredited investors through licensed representatives, evaluated first for suitability and risk and modeled for statutory active-income tax treatment.",
    href: "/strategies/energy-strategies",
    linkLabel: "Explore Energy Strategies",
  },
];

const glossaryJsonLd = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  "@id": `${SITE_URL}/glossary#termset`,
  name: "Iron Bridge Solutions Business Tax Strategy Glossary",
  url: `${SITE_URL}/glossary`,
  description:
    "Plain-English definitions of core federal and Utah tax strategy concepts used in proactive business tax planning.",
  publisher: { "@id": ORG_ID },
  hasDefinedTerm: TERMS.map((t) => ({
    "@type": "DefinedTerm",
    "@id": `${SITE_URL}/glossary#${t.id}`,
    name: t.term,
    description: t.definition,
    inDefinedTermSet: `${SITE_URL}/glossary#termset`,
    url: `${SITE_URL}/glossary#${t.id}`,
  })),
};

export default function GlossaryPage() {
  return (
    <Subpage
      eyebrow="Reference"
      jsonLd={glossaryJsonLd}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Glossary", href: "/glossary" },
      ]}
      title={
        <>
          Tax strategy <em className="serif">glossary.</em>
        </>
      }
      lede="Plain-English definitions of the statutory rules, deadlines, and planning vehicles we model inside forward tax projections, with links to the full strategies and calculators."
    >
      <SpSection>
        <div className="glossary-grid">
          {TERMS.map((t) => (
            <article key={t.id} id={t.id} className="glossary-card">
              <div className="glossary-cat">{t.category}</div>
              <h2 className="glossary-term">{t.term}</h2>
              <p className="glossary-def">{t.definition}</p>
              <Link href={t.href} className="glossary-link">
                {t.linkLabel} →
              </Link>
            </article>
          ))}
        </div>
      </SpSection>

      <SpCta />
    </Subpage>
  );
}
