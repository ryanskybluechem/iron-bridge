import type { Metadata } from "next";
import Link from "next/link";
import { Subpage, SpSection, SpProse, SpFacts, SpCta } from "../../components/Subpage";
import Reveal from "../../components/Reveal";
import FAQ from "../../components/FAQ";
import { buildPageMetadata, faqJsonLd, serviceJsonLd, type FaqItem } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Entity Structure, S-Corp Compensation & Retirement Tax Design",
  description:
    "Model LLC, S-Corp, C-Corp, and multi-entity structures alongside reasonable compensation, Section 199A QBI, and cash balance plans before year-end deadlines lock them in.",
  path: "/strategies/entity-compensation",
  keywords: [
    "entity structure tax strategy",
    "S-Corp reasonable compensation",
    "QBI deduction Section 199A",
    "cash balance plan business owner",
    "multi-entity tax planning",
    "LLC vs S-Corp vs C-Corp",
  ],
});

const faqs: FaqItem[] = [
  {
    q: "Why should entity type, owner salary, and retirement plans be modeled together?",
    a: "Lowering an S-Corporation W-2 salary reduces payroll tax, but it can also shrink your Section 199A Qualified Business Income (QBI) W-2 wage limit and reduce maximum 401(k), profit-sharing, or cash balance plan contributions. Modeling all three variables in one projection finds the true net tax optimum.",
  },
  {
    q: "How do I know if my S-Corp reasonable compensation is defensible?",
    a: "The IRS evaluates reasonable compensation based on role duties, time spent, training/experience, industry wage data, and company profitability. We build a documented compensation benchmark tied to your actual role rather than an arbitrary percentage rule of thumb.",
  },
  {
    q: "What are the deadlines for entity elections and retirement plans?",
    a: "Payroll compensation adjustments must run before December 31 of the tax year. S-Corp elections generally require filing Form 2553 within 2 months and 15 days of the start of the tax year (unless late-election relief applies). While some employer-funded plans can be adopted up to the extended filing deadline, employee 401(k) salary deferrals and many plan designs require setup before December 31.",
  },
  {
    q: "Can I compare LLC, S-Corp, and C-Corp taxes before meeting?",
    a: "Yes. You can run an illustrative first pass using Iron Bridge's free Entity Structure Comparator tool, then have us model your actual multi-entity returns, QBI phaseouts, and state tax rules.",
  },
];

const jsonLd = [
  serviceJsonLd({
    name: "Entity Structure & Owner Compensation Design",
    description:
      "Integrated tax modeling of entity elections (S-Corp, C-Corp, partnership, multi-entity), reasonable officer compensation, Section 199A QBI optimization, and qualified retirement plans.",
    path: "/strategies/entity-compensation",
    serviceType: "Entity Structure and Executive Compensation Tax Planning",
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
          Entity + <em className="serif">Compensation Design</em>
        </>
      }
      lede="Ownership, compensation and retirement planning are usually decided one at a time, by different people, at different points in the year. We model them as a single system, because that is closer to how the tax bill actually gets calculated."
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Strategies", href: "/strategies" },
        { label: "Entity + Compensation Design", href: "/strategies/entity-compensation" },
      ]}
    >
      <SpSection>
        <Reveal>
          <div className="sp-pull">
            Three decisions, made separately, rarely add up to{" "}
            <em className="serif">the most efficient structure available.</em>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <SpProse>
            <h2>One system, not three separate decisions</h2>
            <p>
              Most business owners set ownership, compensation and retirement
              decisions at different times, for different reasons, often with
              different advisors involved in each. The entity gets set up
              when the business starts. Compensation gets set once a year,
              often just to clear a payroll deadline. A retirement plan gets
              added later, if at all. Each decision is reasonable on its own.
              Together, they rarely add up to the most efficient structure
              available.
            </p>
            <p>
              We treat entity structure, compensation and retirement planning
              as one model. The split between salary and distribution affects
              payroll tax, qualified business income treatment, and how much
              can be contributed to a retirement plan. The entity type, S
              corporation, C corporation, partnership, or a combination
              across multiple entities, changes which of those levers are
              even available. Reviewing these pieces together, instead of one
              at a time, is usually where the largest and most durable
              planning opportunity sits. Compare baseline scenarios with our{" "}
              <Link href="/tools/entity-comparator">
                entity structure comparator
              </Link>{" "}
              or read our deep dive on{" "}
              <Link href="/articles/s-corp-reasonable-compensation-qbi-retirement">
                S-Corp compensation, QBI, and cash balance plans
              </Link>
              .
            </p>
          </SpProse>
        </Reveal>
        <div style={{ marginTop: 44 }}>
          <SpFacts
            items={[
              { v: "20% QBI", l: "IRC §199A permanent deduction" },
              { v: "$24,500", l: "2026 401(k) employee deferral limit" },
              { v: "W-2 vs K-1", l: "Modeled against payroll + QBI" },
              { v: "Dec 31", l: "Payroll & deferral cutoff" },
            ]}
          />
        </div>
      </SpSection>

      <SpSection tone="alt">
        <Reveal>
          <div className="sp-split">
            <div className="sp-split-aside">
              <div className="sp-split-index">01</div>
              <h2 className="sp-split-title">Where this shows up</h2>
              <p className="sp-split-note">
                Signals that a review is overdue.
              </p>
            </div>
            <SpProse>
              <p>
                This work tends to matter most for owners who have grown past
                a simple structure: multiple entities under common ownership,
                a mix of active and passive income, compensation that has not
                been revisited since the business was smaller, or a
                retirement plan that has never been reviewed against current
                income levels. See how these pieces came together in{" "}
                <Link href="/case-study">an actual engagement</Link>.
              </p>
              <ul>
                <li>
                  S corporation owners setting reasonable compensation
                  without a documented basis for the number
                </li>
                <li>
                  Multiple related entities with inconsistent compensation or
                  ownership treatment across them
                </li>
                <li>
                  Owners with no qualified retirement plan, or a plan that
                  has not kept pace with income
                </li>
                <li>
                  Businesses considering a change in entity type ahead of a
                  sale, expansion or new partner
                </li>
              </ul>
            </SpProse>
          </div>
        </Reveal>

        <Reveal delay={60}>
          <div className="sp-split">
            <div className="sp-split-aside">
              <div className="sp-split-index">02</div>
              <h2 className="sp-split-title">How we model it</h2>
              <p className="sp-split-note">
                Alternatives, projected forward, before you commit.
              </p>
            </div>
            <SpProse>
              <p>
                We start with the entity structure and prior returns, then
                layer in current compensation, ownership percentages and any
                existing retirement plan. From there we build alternatives: a
                different salary-to-distribution split, a different entity
                election, a retirement plan design suited to the income
                level, or a restructuring across entities where more than one
                is involved. Each alternative is projected forward so the
                owner can see the tax effect, the cash required, and any
                nontax tradeoffs before committing to a change. This is the
                same modeling discipline behind every step of the{" "}
                <Link href="/process">Iron Bridge process</Link>.
              </p>
            </SpProse>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="sp-split">
            <div className="sp-split-aside">
              <div className="sp-split-index">03</div>
              <h2 className="sp-split-title">Why timing matters</h2>
              <p className="sp-split-note">
                Options disappear once the year closes.
              </p>
            </div>
            <SpProse>
              <div className="sp-callout">
                <strong>
                  Entity elections and compensation structures generally need
                  to be in place before the tax year they apply to closes
                </strong>
                , and some retirement plan types must be adopted before
                December 31 to count for that year.
              </div>
              <p>
                Waiting until a return is being prepared removes most of the
                available options. Reviewing the structure earlier in the
                year, while there is still time to make a change, is what
                keeps these decisions from becoming fixed by default.
              </p>
              <p>
                As with any strategy discussed here, deduction and tax
                treatment depends on individual facts and current law, and
                should be reviewed with the tax and legal professionals
                responsible for your return.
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
          <Link className="sp-card" href="/strategies/capital-cfo-strategy">
            <span className="sp-card-num">01</span>
            <span className="sp-card-t">Capital + CFO Strategy</span>
            <span className="sp-card-d">
              Tax strategy works best when it fits cash flow, debt,
              liquidity, investment and operating goals. We model the whole
              picture.
            </span>
            <span className="sp-card-cta">Read more →</span>
          </Link>

          <Link className="sp-card" href="/case-study">
            <span className="sp-card-num">02</span>
            <span className="sp-card-t">Case Study</span>
            <span className="sp-card-d">
              See entity, compensation and retirement design modeled
              alongside real estate and energy strategy in one engagement.
            </span>
            <span className="sp-card-cta">Read more →</span>
          </Link>

          <Link className="sp-card" href="/process">
            <span className="sp-card-num">03</span>
            <span className="sp-card-t">Process</span>
            <span className="sp-card-d">
              How a forward tax projection turns into a modeled, decided and
              executed plan before the year closes.
            </span>
            <span className="sp-card-cta">Read more →</span>
          </Link>
        </div>
      </SpSection>

      <SpSection>
        <div className="section-head">
          <div className="section-eyebrow">Side-by-side comparison</div>
          <h2 className="section-title">
            LLC vs. S-Corp vs.{" "}
            <em className="serif">C-Corporation.</em>
          </h2>
        </div>
        <div className="sp-table-wrap">
          <table className="sp-table">
            <caption>
              Federal tax mechanics modeled together with compensation, QBI, and retirement plans
            </caption>
            <thead>
              <tr>
                <th scope="col">Factor</th>
                <th scope="col">LLC / Sole Prop (Default)</th>
                <th scope="col">S-Corporation</th>
                <th scope="col">C-Corporation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Payroll / SE tax</th>
                <td>Self-employment tax on entire net business profit</td>
                <td>Payroll tax on reasonable W-2 salary only; K-1 distributions exempt</td>
                <td>Payroll tax on W-2 salary; dividends exempt from payroll tax</td>
              </tr>
              <tr>
                <th scope="row">Section 199A QBI (20%)</th>
                <td>Eligible (subject to income &amp; wage limits)</td>
                <td>Eligible; officer W-2 wages count toward 50% W-2 wage limit</td>
                <td>Not eligible</td>
              </tr>
              <tr>
                <th scope="row">Taxation layers</th>
                <td>Single pass-through level</td>
                <td>Single pass-through level</td>
                <td>21% federal corporate rate + shareholder tax on dividends</td>
              </tr>
              <tr>
                <th scope="row">Retirement plan base</th>
                <td>Net self-employment earnings</td>
                <td>W-2 wages only (K-1 distributions excluded)</td>
                <td>W-2 wages</td>
              </tr>
              <tr>
                <th scope="row">Best fit</th>
                <td>Early-stage businesses or real estate holding LLCs</td>
                <td>Profitable operating businesses optimizing FICA + QBI + retirement</td>
                <td>Reinvesting profits at 21%, institutional raises, or QSBS (§1202) exits</td>
              </tr>
            </tbody>
          </table>
        </div>
      </SpSection>

      <SpSection tone="alt">
        <div className="section-head">
          <div className="section-eyebrow">Frequently asked</div>
          <h2 className="section-title">
            Entity &amp; compensation <em className="serif">questions.</em>
          </h2>
        </div>
        <FAQ items={faqs} />
      </SpSection>

      <SpCta />
    </Subpage>
  );
}
