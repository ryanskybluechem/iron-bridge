import type { Metadata } from "next";
import Link from "next/link";
import { Subpage, SpSection, SpProse, SpFacts, SpCta } from "../../components/Subpage";
import Reveal from "../../components/Reveal";
import FAQ from "../../components/FAQ";
import { buildPageMetadata, faqJsonLd, serviceJsonLd, type FaqItem } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "1031 Exchange to DST Tax Deferral Strategy",
  description:
    "Coordinate your qualified intermediary, 45-day identification window, and 180-day close on a 1031 exchange, including passive Delaware Statutory Trust (DST) options for accredited investors.",
  path: "/strategies/1031-dst",
  keywords: [
    "1031 exchange to DST",
    "Delaware Statutory Trust 1031",
    "45 day identification rule",
    "180 day exchange deadline",
    "qualified intermediary 1031",
    "passive 1031 replacement property",
  ],
});

const faqs: FaqItem[] = [
  {
    q: "What are the 45-day and 180-day deadlines in a 1031 exchange?",
    a: "Under IRC Section 1031, you have 45 calendar days from closing the relinquished property to identify replacement property in writing to your Qualified Intermediary, and 180 calendar days from that same closing date (or your tax return due date, if earlier) to close on the replacement property. Both deadlines are strict and do not extend for weekends, holidays, or financing delays.",
  },
  {
    q: "How does a Delaware Statutory Trust (DST) qualify as 1031 replacement property?",
    a: "Under IRS Revenue Ruling 2004-86, a properly structured DST is treated as direct ownership of like-kind real estate for 1031 purposes. Eligible accredited investors can exchange into institutional-grade real estate passively without landlord duties, often closing quickly inside the 45-day identification window.",
  },
  {
    q: "When do I need to involve a Qualified Intermediary (QI)?",
    a: "A Qualified Intermediary must be engaged before the sale of your relinquished property closes. If sale proceeds touch your bank account or come under your constructive receipt, the exchange is disqualified and capital gains plus depreciation recapture become immediately taxable.",
  },
  {
    q: "Who is eligible to invest in a DST?",
    a: "DST interests are regulated securities available only to eligible accredited investors and placed only through appropriately licensed representatives. Like all real estate securities, DSTs are illiquid and involve risk, including loss of principal.",
  },
];

const jsonLd = [
  serviceJsonLd({
    name: "1031 Exchange to Delaware Statutory Trust (DST) Strategy",
    description:
      "End-to-end 1031 exchange modeling, Qualified Intermediary coordination, 45/180-day clock management, and DST replacement evaluation for eligible accredited investors.",
    path: "/strategies/1031-dst",
    serviceType: "1031 Exchange and DST Tax Deferral Strategy",
  }),
  faqJsonLd(faqs),
];

export default function Page() {
  return (
    <Subpage
      eyebrow="Strategy"
      jsonLd={jsonLd}
      title={
        <>
          1031 <em className="serif">Exchange → DST</em>
        </>
      }
      lede="A 1031 exchange defers the gain on the sale of real estate by moving it into replacement property under a strict set of deadlines. We coordinate the qualified intermediary, the identification window and the closing timeline as one sequence."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Strategies", href: "/strategies" },
        { label: "1031 Exchange → DST", href: "/strategies/1031-dst" },
      ]}
    >
      <SpSection>
        <Reveal>
          <div className="sp-pull">
            Keep capital working in{" "}
            <em className="serif">real estate</em>, not on its way to tax.
          </div>
        </Reveal>
        <Reveal delay={80}>
          <SpProse>
            <h2>Deferring gain without stepping out of real estate</h2>
            <p>
              A 1031 exchange lets an owner sell investment or business-use
              real estate and defer the capital gain by reinvesting the
              proceeds into replacement property, rather than paying tax on
              the sale in the current year. The strategy keeps capital
              working in real estate instead of handing a portion of it to
              tax on the way out. It requires strict adherence to IRS
              deadlines and qualified intermediary rules, so the mechanics
              matter as much as the decision to exchange in the first place.
              An exchange is one path for an owner already weighing a{" "}
              <Link href="/strategies/real-estate-cost-seg">
                cost segregation study
              </Link>{" "}
              on the property being sold. Read our full{" "}
              <Link href="/articles/1031-exchange-dst-deadlines-guide">
                1031 exchange and DST deadlines guide
              </Link>{" "}
              for the statutory rules and identification traps.
            </p>
          </SpProse>
        </Reveal>
        <div style={{ marginTop: 44 }}>
          <SpFacts
            items={[
              { v: "45 days", l: "Written identification window" },
              { v: "180 days", l: "Maximum replacement closing window" },
              { v: "Rev. Rul. 2004-86", l: "IRS DST like-kind authority" },
              { v: "Before close", l: "When QI must be engaged" },
            ]}
          />
        </div>
      </SpSection>

      <SpSection tone="alt">
        <Reveal>
          <div className="sp-split">
            <div className="sp-split-aside">
              <div className="sp-split-index">01</div>
              <h2 className="sp-split-title">Two clocks that do not stop</h2>
              <p className="sp-split-note">
                Both run from the same closing date.
              </p>
            </div>
            <SpProse>
              <div className="sp-callout">
                <strong>
                  Once the relinquished property closes, an owner has 45 days
                  to identify replacement property and 180 days from the
                  original closing to complete the purchase of the
                  replacement.
                </strong>{" "}
                Both clocks run from the same closing date, they do not
                pause, and they are not extended for financing delays or due
                diligence.
              </div>
              <p>
                Proceeds from the sale have to move through a qualified
                intermediary and never pass through the seller&apos;s hands,
                or the exchange fails. We coordinate the QI relationship, the
                identification, and the closing timeline as one sequence
                rather than three separate events.
              </p>
            </SpProse>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="sp-split">
            <div className="sp-split-aside">
              <div className="sp-split-index">02</div>
              <h2 className="sp-split-title">Where a DST fits</h2>
              <p className="sp-split-note">
                A regulated security, not for every exchange.
              </p>
            </div>
            <SpProse>
              <p>
                A Delaware Statutory Trust, or DST, is one form of
                replacement property. Instead of buying and managing another
                property directly, an owner can acquire a fractional interest
                in institutional-grade real estate held inside the trust,
                with no landlord responsibilities. DST interests are
                securities, available only to eligible accredited investors,
                and placed only through licensed representatives. Like any
                investment, they carry risk, including loss of principal, and
                are not appropriate for every owner or every exchange. Some
                owners weigh a DST against other regulated,
                securities-based{" "}
                <Link href="/strategies/energy-strategies">
                  energy strategies
                </Link>{" "}
                that carry similar eligibility and suitability requirements.
              </p>
            </SpProse>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="sp-split">
            <div className="sp-split-aside">
              <div className="sp-split-index">03</div>
              <h2 className="sp-split-title">
                What has to be true for this to work
              </h2>
              <p className="sp-split-note">
                Modeled before the contract, not after.
              </p>
            </div>
            <SpProse>
              <p>
                An exchange needs to be modeled before the relinquished
                property is under contract, not after. That means knowing the
                likely gain, having a qualified intermediary lined up, and
                having a real short list of replacement options, DST or
                direct, ready to move on inside the 45-day window. Owners who
                wait until closing to think about replacement property are
                often the ones who end up rushed into a decision they would
                not have made with more time. See how an exchange was
                sequenced alongside other strategies in{" "}
                <Link href="/case-study">an actual engagement</Link>.
              </p>
              <p>
                Deferral and deduction treatment depends on individual facts
                and current law, and should be reviewed with the tax and
                legal professionals responsible for your return.
              </p>
            </SpProse>
          </div>
        </Reveal>
      </SpSection>

      <SpSection>
        <div className="section-head">
          <div className="section-eyebrow">Related</div>
          <h2 className="section-title">Where this connects.</h2>
        </div>
        <div className="sp-cards">
          <Link className="sp-card" href="/strategies/real-estate-cost-seg">
            <span className="sp-card-num">01</span>
            <span className="sp-card-t">Real Estate + Cost Segregation</span>
            <span className="sp-card-d">
              Model acquisitions, placed-in-service timing, cost segregation
              and depreciation before capital is committed.
            </span>
            <span className="sp-card-cta">Read more →</span>
          </Link>

          <Link className="sp-card" href="/strategies/energy-strategies">
            <span className="sp-card-num">02</span>
            <span className="sp-card-t">Energy Strategies</span>
            <span className="sp-card-d">
              Evaluate regulated securities-based energy strategies where
              suitability, tax treatment and investor eligibility align.
            </span>
            <span className="sp-card-cta">Read more →</span>
          </Link>

          <Link className="sp-card" href="/case-study">
            <span className="sp-card-num">03</span>
            <span className="sp-card-t">Case Study</span>
            <span className="sp-card-d">
              See an exchange sequenced alongside entity, real estate and
              energy strategy in one actual engagement.
            </span>
            <span className="sp-card-cta">Read more →</span>
          </Link>
        </div>
      </SpSection>

      <SpSection>
        <div className="section-head">
          <div className="section-eyebrow">Side-by-side comparison</div>
          <h2 className="section-title">
            Direct 1031 vs. DST vs.{" "}
            <em className="serif">taxable sale.</em>
          </h2>
        </div>
        <div className="sp-table-wrap">
          <table className="sp-table">
            <caption>
              Exit path comparison for appreciated investment or business-use real estate
            </caption>
            <thead>
              <tr>
                <th scope="col">Factor</th>
                <th scope="col">Direct 1031 Replacement</th>
                <th scope="col">1031 → DST (Rev. Rul. 2004-86)</th>
                <th scope="col">Straight Taxable Sale</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Capital gains &amp; recapture</th>
                <td>Deferred if full equity &amp; debt replaced</td>
                <td>Deferred if full equity &amp; debt replaced</td>
                <td>Taxed in year of sale (federal + NIIT + recapture + state)</td>
              </tr>
              <tr>
                <th scope="row">45-day / 180-day deadlines</th>
                <td>Strict; high risk of rushed diligence or loan delays</td>
                <td>Strict; pre-packaged offerings can close in days</td>
                <td>None</td>
              </tr>
              <tr>
                <th scope="row">Management &amp; debt liability</th>
                <td>Active landlord duties; typically personal debt guarantees</td>
                <td>Fully passive; non-recourse institutional debt</td>
                <td>None after closing</td>
              </tr>
              <tr>
                <th scope="row">Investor eligibility</th>
                <td>Any real estate owner</td>
                <td>Eligible accredited investors only (regulated security)</td>
                <td>Any real estate owner</td>
              </tr>
              <tr>
                <th scope="row">Liquidity &amp; control</th>
                <td>Full control over sale, refinance, and leases</td>
                <td>Illiquid (typically 5–10 yr hold); trustee-managed</td>
                <td>Immediate after-tax cash</td>
              </tr>
            </tbody>
          </table>
        </div>
      </SpSection>

      <SpSection tone="alt">
        <div className="section-head">
          <div className="section-eyebrow">Frequently asked</div>
          <h2 className="section-title">
            1031 &amp; DST <em className="serif">questions.</em>
          </h2>
        </div>
        <FAQ items={faqs} />
      </SpSection>

      <SpCta />
    </Subpage>
  );
}
