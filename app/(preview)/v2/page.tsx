import Link from "next/link";
import Image from "next/image";
import Wordmark from "@/app/(v2)/components/Wordmark";
import { ARTICLES, formatDate } from "@/app/(v2)/articles/data";
import V2Nav from "./components/V2Nav";
import V2Faq from "./components/V2Faq";

const PRACTICES = [
  {
    num: "01",
    code: "IRC §168(k) · MACRS",
    title: "Real Estate & Cost Segregation",
    desc: "Pre-acquisition and look-back engineering cost segregation, placed-in-service timing, and 100% bonus depreciation modeled before capital is committed.",
    href: "/strategies/real-estate-cost-seg",
  },
  {
    num: "02",
    code: "IRC §1031 · Rev. Rul. 2004-86",
    title: "1031 Exchange to DST",
    desc: "End-to-end coordination of the Qualified Intermediary, strict 45-day identification and 180-day closing clocks, and passive DST replacement property for eligible accredited investors.",
    href: "/strategies/1031-dst",
  },
  {
    num: "03",
    code: "IRC §199A · Qualified Plans",
    title: "Entity & Compensation Design",
    desc: "S-Corp, C-Corp, partnership, and multi-entity architecture modeled jointly with reasonable compensation, permanent 20% QBI, Utah PTET, and cash balance pension plans.",
    href: "/strategies/entity-compensation",
  },
  {
    num: "04",
    code: "Series 7 · Accredited",
    title: "Regulated Energy Strategies",
    desc: "Suitability-first evaluation of regulated securities-based energy allocations placed through licensed representatives and sized against active ordinary income.",
    href: "/strategies/energy-strategies",
  },
  {
    num: "05",
    code: "IRC §1060 · Pre-LOI",
    title: "M&A & Liquidity Events",
    desc: "Pre-LOI modeling of asset versus equity sale tax outcomes, Form 8594 purchase price allocation, real estate carve-outs, installment notes, and post-exit reinvestment.",
    href: "/strategies/ma-liquidity",
  },
  {
    num: "06",
    code: "Debt · Liquidity · Runway",
    title: "Capital & CFO Strategy",
    desc: "Testing every proposed tax move against lender covenants, borrowing capacity, working capital, and 24-month operating cash flow so tax savings strengthen the balance sheet.",
    href: "/strategies/capital-cfo-strategy",
  },
];

const SEQUENCE = [
  {
    num: "01",
    phase: "Project",
    title: "One forward tax projection",
    desc: "Prior returns, year-to-date financials, entity structure, and expected fourth-quarter income are consolidated into a single forward liability model while the year is still open.",
  },
  {
    num: "02",
    phase: "Model",
    title: "Every option quantified side by side",
    desc: "Each eligible strategy is evaluated on tax reduced, cash required, debt-covenant impact, risk, and long-term economics. Anything that weakens your balance sheet is ruled out.",
  },
  {
    num: "03",
    phase: "Decide",
    title: "Align the right team around the plan",
    desc: "Keep your existing CPA if that relationship is working—we coordinate directly alongside them. Or consolidate tax preparation, projections, and execution under Iron Bridge.",
  },
  {
    num: "04",
    phase: "Execute",
    title: "Sequence every deadline before December 31",
    desc: "Funding, closings, retirement plan documents, payroll adjustments, and placed-in-service dates are tracked through year-end and delivered cleanly to whoever signs the return.",
  },
];

const MEMO_ROWS = [
  {
    kind: "baseline" as const,
    layer: "Baseline Projected Federal & State Liability",
    detail:
      "Mountain West business owner · ~$3.7M annual income · four operating entities · conventional deductions phased out",
    deductions: "—",
    cash: "—",
    saved: "—",
    balance: "$1,208,131",
  },
  {
    kind: "layer" as const,
    layer: "Layer 01 · Entity, Compensation & Qualified Plan Design",
    detail:
      "Compensation, IRC §199A QBI, and qualified-plan structure aligned across all four entities",
    deductions: "$80,000",
    cash: "$80,000",
    saved: "($33,000)",
    balance: "$1,175,131",
  },
  {
    kind: "layer" as const,
    layer: "Layer 02 · Real Estate & Cost Segregation",
    detail:
      "Cost segregation study on existing buildings paired with a cash-flowing acquisition and first-year depreciation",
    deductions: "$1,345,000",
    cash: "$455,000",
    saved: "($560,000)",
    balance: "$615,131",
  },
  {
    kind: "layer" as const,
    layer: "Layer 03 · Regulated Energy Allocation",
    detail:
      "Securities-based energy allocation placed through licensed representatives and sized against active income",
    deductions: "$450,000",
    cash: "$500,000",
    saved: "($187,938)",
    balance: "$427,193",
  },
  {
    kind: "total" as const,
    layer: "Adjusted Year-One Tax Liability (39.2% → 11.5% Effective Rate)",
    detail:
      "$1.81 in deductions per $1.00 of cash deployed · executed before December 31",
    deductions: "$1,875,000",
    cash: "$1,035,000",
    saved: "($780,938)",
    balance: "$427,193",
  },
];

export default function InstitutionalV2Preview() {
  const featuredArticles = ARTICLES.slice(0, 4);

  return (
    <>
      {/* Unindexed preview strip for client review */}
      <div className="v2-preview-strip">
        <div className="v2-container v2-preview-strip-inner">
          <span>
            <strong>Private Design Preview (/v2)</strong> · Unindexed draft for
            partner approval
          </span>
          <Link href="/">Return to current live site (/) →</Link>
        </div>
      </div>

      <V2Nav />

      {/* ─── 01 · Architectural Obsidian Hero ─────────────────────────── */}
      <section className="v2-hero">
        <div className="v2-hero-gridlines" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="v2-container v2-hero-inner">
          <div className="v2-hero-dateline">
            <span>Ogden, Utah · Mountain West &amp; Nationwide</span>
            <span className="v2-hero-dateline-accent">
              Proactive Tax &amp; Private Capital Advisory
            </span>
          </div>

          <div className="v2-hero-main">
            <div>
              <h1 className="v2-hero-h1">
                Forward tax architecture for business owners and private
                capital.
              </h1>
              <p className="v2-hero-sub">
                Most owners learn what they owe after December 31, when a tax
                return can only record history. Iron Bridge builds a forward tax
                projection while the year is still open—modeling entity design,
                real estate, 1031 exchanges, energy, and M&amp;A decisions
                before deadlines lock them in.
              </p>
              <div className="v2-hero-cta">
                <Link href="/contact" className="v2-btn v2-btn--ivory">
                  Request a Confidential Review →
                </Link>
                <a href="#case-study" className="v2-link-rule v2-link-rule--dark">
                  Examine the $780K Case Study
                </a>
              </div>
            </div>

            <aside className="v2-hero-aside">
              <div className="v2-hero-aside-k">CPA Alignment</div>
              <p className="v2-hero-aside-p">
                Keep the CPA you trust—we build the projection and execute
                alongside them. Or bring tax preparation, projections, and
                strategy together under one Iron Bridge team.
              </p>
              <ul className="v2-hero-aside-list">
                <li>CPA &amp; Public Accounting Pedigree</li>
                <li>FINRA Series 7 Licensed Placement</li>
                <li>Commercial Underwriting &amp; M&amp;A CFO</li>
              </ul>
            </aside>
          </div>

          <div className="v2-hero-ledger">
            <div className="v2-ledger-cell">
              <div className="v2-ledger-val">$15M+</div>
              <div className="v2-ledger-label">
                Tax savings modeled and executed for clients
              </div>
            </div>
            <div className="v2-ledger-cell">
              <div className="v2-ledger-val">$700M+</div>
              <div className="v2-ledger-label">
                Commercial credit underwritten across partner careers
              </div>
            </div>
            <div className="v2-ledger-cell">
              <div className="v2-ledger-val">$150M+</div>
              <div className="v2-ledger-label">
                Capital sourced and M&amp;A transaction volume advised
              </div>
            </div>
            <div className="v2-ledger-cell">
              <div className="v2-ledger-val">Dec 31</div>
              <div className="v2-ledger-label">
                Hard statutory deadline for most year-end execution
              </div>
            </div>
          </div>
        </div>
      </section>

      <main>
        {/* ─── 02 · Mandate & CPA Alignment ───────────────────────────── */}
        <section className="v2-section" id="mandate">
          <div className="v2-container">
            <div className="v2-section-header">
              <div>
                <div className="v2-kicker">
                  <span className="v2-kicker-rule" />
                  <span>01 · The Mandate</span>
                </div>
                <h2 className="v2-h2">
                  Lower the liability. Compound the savings. Diversify beyond a
                  single operating company.
                </h2>
              </div>
              <p className="v2-section-lede">
                Every engagement begins with one forward tax projection. Once
                your projected exposure is quantified, every option is weighed
                on after-tax return, liquidity, and long-term balance-sheet
                resilience—never pitched as an isolated tactic.
              </p>
            </div>

            <div className="v2-pillars">
              <div className="v2-pillar">
                <div className="v2-pillar-num">I · REDUCE</div>
                <h3 className="v2-pillar-title">Save money first</h3>
                <p className="v2-pillar-desc">
                  Tax reduction is the highest-certainty return available to a
                  profitable owner. Forward projections identify eligible
                  entity, real estate, and qualified-plan moves while there is
                  still runway to execute.
                </p>
                <div className="v2-pillar-note">
                  $780,938 year-one reduction · anonymized client memo below
                </div>
              </div>

              <div className="v2-pillar">
                <div className="v2-pillar-num">II · COMPOUND</div>
                <h3 className="v2-pillar-title">Put the capital to work</h3>
                <p className="v2-pillar-desc">
                  Lowering a tax bill is not the finish line. Redirecting saved
                  tax dollars into cash-flowing real estate, productive assets,
                  and structured plans allows capital to compound year after
                  year instead of exiting to the Treasury.
                </p>
                <div className="v2-pillar-note">
                  $6.9M illustrative 10-yr value of $500K/yr compounded at 7%
                </div>
              </div>

              <div className="v2-pillar">
                <div className="v2-pillar-num">III · DIVERSIFY</div>
                <h3 className="v2-pillar-title">De-risk owner concentration</h3>
                <p className="v2-pillar-desc">
                  Most founders hold 80%+ of their net worth inside one
                  operating entity. Where suitability and timing align, we help
                  build durable wealth across real estate, regulated energy, and
                  securities alongside the core business.
                </p>
                <div className="v2-pillar-note">
                  Operating company + real estate + energy + securities
                </div>
              </div>
            </div>

            <div className="v2-cpa-band">
              <div>
                <h3 className="v2-cpa-title">
                  Designed to fit cleanly around your existing CPA—or replace a
                  reactive relationship entirely.
                </h3>
                <p className="v2-cpa-copy">
                  Traditional compliance firms look backward in March and April.
                  Iron Bridge operates forward in Q2, Q3, and Q4—bridging tax,
                  commercial lending, real estate, M&amp;A, and licensed
                  securities under one roof so no opportunity falls between
                  professional silos.
                </p>
              </div>

              <div className="v2-cpa-options">
                <div className="v2-cpa-opt">
                  <div className="v2-cpa-opt-tag">Option A · Co-Advisory</div>
                  <h3>Work alongside your current CPA</h3>
                  <p>
                    Keep the filing relationship you trust. We build the forward
                    projection, model the strategies, coordinate implementation,
                    and deliver clean documentation for your CPA to file.
                  </p>
                </div>
                <div className="v2-cpa-opt">
                  <div className="v2-cpa-opt-tag">Option B · Consolidated</div>
                  <h3>One integrated Iron Bridge team</h3>
                  <p>
                    If your current relationship isn&apos;t delivering proactive
                    planning, transition preparation, projections, strategy, and
                    execution into one accountable firm.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 03 · Six Practice Areas (2×3 Hairline Grid) ────────────── */}
        <section className="v2-section v2-section--alt" id="practices">
          <div className="v2-container">
            <div className="v2-section-header">
              <div>
                <div className="v2-kicker">
                  <span className="v2-kicker-rule" />
                  <span>02 · Practice Areas</span>
                </div>
                <h2 className="v2-h2">
                  Six disciplines modeled inside a single financial projection.
                </h2>
              </div>
              <p className="v2-section-lede">
                Every practice area below is evaluated against the same forward
                projection, cash-flow forecast, and statutory calendar—so no
                move is pursued in isolation.
              </p>
            </div>

            <div className="v2-practice-grid">
              {PRACTICES.map((p) => (
                <Link key={p.num} href={p.href} className="v2-practice-cell">
                  <div className="v2-practice-top">
                    <span className="v2-practice-num">{p.num}</span>
                    <span className="v2-practice-code">{p.code}</span>
                  </div>
                  <h3 className="v2-practice-title">{p.title}</h3>
                  <p className="v2-practice-desc">{p.desc}</p>
                  <span className="v2-practice-cta">View Practice →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── 04 · Case Study Financial Memorandum Ledger ────────────── */}
        <section className="v2-section v2-section--dark" id="case-study">
          <div className="v2-container">
            <div className="v2-section-header">
              <div>
                <div className="v2-kicker">
                  <span className="v2-kicker-rule" />
                  <span>03 · Representative Engagement</span>
                </div>
                <h2 className="v2-h2">
                  A $1,208,131 projected tax bill reduced by $780,938 in year
                  one.
                </h2>
              </div>
              <p className="v2-section-lede">
                Anonymized Mountain West operating owner (~$3.7M annual income
                across four entities). Conventional tax breaks were largely
                phased out, requiring three coordinated statutory layers before
                December 31.
              </p>
            </div>

            <div className="v2-memo-meta">
              <div className="v2-memo-stat">
                <div className="v2-memo-stat-v v2-memo-stat-v--brass">
                  $780,938
                </div>
                <div className="v2-memo-stat-l">Year-one tax reduction</div>
              </div>
              <div className="v2-memo-stat">
                <div className="v2-memo-stat-v">39.2% → 11.5%</div>
                <div className="v2-memo-stat-l">Effective tax rate</div>
              </div>
              <div className="v2-memo-stat">
                <div className="v2-memo-stat-v">$1.81</div>
                <div className="v2-memo-stat-l">Deductions per $1 cash</div>
              </div>
              <div className="v2-memo-stat">
                <div className="v2-memo-stat-v">3 Layers</div>
                <div className="v2-memo-stat-l">Entity · Property · Energy</div>
              </div>
            </div>

            <div className="v2-ledger-wrap">
              <table className="v2-ledger-table">
                <thead>
                  <tr>
                    <th scope="col">Strategy Layer &amp; Mechanics</th>
                    <th scope="col" className="num">
                      Deductions
                    </th>
                    <th scope="col" className="num">
                      Cash Deployed
                    </th>
                    <th scope="col" className="num">
                      Tax Saved
                    </th>
                    <th scope="col" className="num">
                      Running Tax
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {MEMO_ROWS.map((row) => (
                    <tr
                      key={row.layer}
                      className={
                        row.kind === "baseline"
                          ? "is-baseline"
                          : row.kind === "total"
                            ? "is-total"
                            : undefined
                      }
                    >
                      <td>
                        <span className="v2-ledger-row-title">{row.layer}</span>
                        <span className="v2-ledger-row-sub">{row.detail}</span>
                      </td>
                      <td className="num">{row.deductions}</td>
                      <td className="num">{row.cash}</td>
                      <td
                        className={`num${row.saved !== "—" ? " v2-ledger-save" : ""}`}
                      >
                        {row.saved}
                      </td>
                      <td className="num">{row.balance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="v2-memo-foot">
              <p className="v2-memo-disclaimer">
                Actual engagement, anonymized. Figures reflect client-specific
                facts and applicable law and do not guarantee future outcomes.
              </p>
              <Link href="/case-study" className="v2-link-rule v2-link-rule--dark">
                Read the Full Case Memorandum →
              </Link>
            </div>
          </div>
        </section>

        {/* ─── 05 · Static 4-Column Engagement Sequence ───────────────── */}
        <section className="v2-section" id="process">
          <div className="v2-container">
            <div className="v2-section-header">
              <div>
                <div className="v2-kicker">
                  <span className="v2-kicker-rule" />
                  <span>04 · Engagement Sequence</span>
                </div>
                <h2 className="v2-h2">
                  Project. Model. Decide. Execute before year-end.
                </h2>
              </div>
              <p className="v2-section-lede">
                Clarity precedes execution. Every engagement follows the same
                four-step discipline so you know the exact tax and cash-flow
                impact before committing capital.
              </p>
            </div>

            <div className="v2-steps">
              {SEQUENCE.map((s) => (
                <div key={s.num} className="v2-step">
                  <div className="v2-step-head">
                    <span className="v2-step-num">{s.num}</span>
                    <span className="v2-step-phase">{s.phase}</span>
                  </div>
                  <h3 className="v2-step-title">{s.title}</h3>
                  <p className="v2-step-desc">{s.desc}</p>
                </div>
              ))}
            </div>

            <div className="v2-tools-bar">
              <div className="v2-tools-bar-copy">
                <h3>Preliminary Modeling Tools</h3>
                <p>
                  Run an illustrative first pass in your browser—no data leaves
                  your device—before our partners model your actual returns and
                  depreciation schedules.
                </p>
              </div>
              <div className="v2-tools-links">
                <Link
                  href="/tools/tax-projection"
                  className="v2-link-rule v2-link-rule--light"
                >
                  Tax Projection Timeline
                </Link>
                <Link
                  href="/tools/entity-comparator"
                  className="v2-link-rule v2-link-rule--light"
                >
                  Entity Comparator
                </Link>
                <Link
                  href="/tools/cash-flow-runway"
                  className="v2-link-rule v2-link-rule--light"
                >
                  Cash Flow Runway
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ─── 06 · Leadership Masthead & Client Perspectives ─────────── */}
        <section className="v2-section v2-section--alt" id="leadership">
          <div className="v2-container">
            <div className="v2-section-header">
              <div>
                <div className="v2-kicker">
                  <span className="v2-kicker-rule" />
                  <span>05 · Leadership</span>
                </div>
                <h2 className="v2-h2">
                  Operators and advisors built around real balance sheets.
                </h2>
              </div>
              <div>
                <p className="v2-section-lede">
                  Iron Bridge brings commercial lending, public accounting,
                  private-equity CFO leadership, real estate development, and
                  Series 7 licensing into one partner-led firm in Ogden, Utah.
                </p>
                <div style={{ marginTop: 18 }}>
                  <Link href="/team" className="v2-link-rule v2-link-rule--light">
                    View Full Firm Directory →
                  </Link>
                </div>
              </div>
            </div>

            <div className="v2-partners">
              <article className="v2-partner">
                <div className="v2-partner-photo">
                  <Image
                    src="/team/david-young.jpg"
                    alt="David Young, MBA — Managing Partner & Co-Founder"
                    fill
                    sizes="200px"
                  />
                </div>
                <div>
                  <div className="v2-partner-role">
                    Managing Partner · Co-Founder
                  </div>
                  <h3 className="v2-partner-name">David Young, MBA</h3>
                  <p className="v2-partner-bio">
                    Underwrote more than $600M in commercial loans, advised on
                    major U.S. Air Force acquisitions, founded and scaled an
                    energy company past $75M in sales, and develops real estate.
                    Co-founded Iron Bridge after experiencing a major unexpected
                    tax bill firsthand.
                  </p>
                  <div className="v2-partner-contact">
                    <a href="tel:8013896558">801-389-6558</a>
                    <a href="mailto:dyoung@ironbridgesolution.com">
                      dyoung@ironbridgesolution.com
                    </a>
                  </div>
                </div>
              </article>

              <article className="v2-partner">
                <div className="v2-partner-photo">
                  <Image
                    src="/team/david-edwards.jpg"
                    alt="David Edwards, MBA — Managing Partner & Co-Founder"
                    fill
                    sizes="200px"
                  />
                </div>
                <div>
                  <div className="v2-partner-role">
                    Managing Partner · Co-Founder · Series 7
                  </div>
                  <h3 className="v2-partner-name">David Edwards, MBA</h3>
                  <p className="v2-partner-bio">
                    Fourteen years in public accounting advising companies
                    representing $4B+ in revenue, ~$200M in client financing,
                    and $150M+ in M&amp;A transactions, followed by serving as
                    CFO scaling a client through a private equity exit.
                  </p>
                  <div className="v2-partner-contact">
                    <a href="tel:8014996824">801-499-6824</a>
                    <a href="mailto:dedwards@ironbridgesolution.com">
                      dedwards@ironbridgesolution.com
                    </a>
                  </div>
                </div>
              </article>
            </div>

            <div className="v2-quotes">
              <figure className="v2-quote">
                <blockquote>
                  “Not only have they helped us with our tax projections and tax
                  mitigation, we’ve set up trusts, operating agreements,
                  retirement and profit sharing plans. We now have peace of mind
                  knowing what is to come for future tax payments while
                  investing in ourselves and our future.”
                </blockquote>
                <figcaption>
                  <span className="v2-quote-name">Kate Jensen</span>
                  <span className="v2-quote-role">Owner, Easy Emissions</span>
                </figcaption>
              </figure>

              <figure className="v2-quote">
                <blockquote>
                  “Rather than offering a one-size-fits-all approach, David and
                  David develop customized strategies that help reduce tax
                  liability while keeping everything compliant and
                  well-organized. What impressed me most was their ability to
                  identify opportunities I would have otherwise overlooked.”
                </blockquote>
                <figcaption>
                  <span className="v2-quote-name">Jared Devroom</span>
                  <span className="v2-quote-role">
                    SBA Loan Officer, Mountain America
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ─── 07 · Selected Insights & Hairline FAQ ──────────────────── */}
        <section className="v2-section" id="insights">
          <div className="v2-container">
            <div className="v2-section-header">
              <div>
                <div className="v2-kicker">
                  <span className="v2-kicker-rule" />
                  <span>06 · Selected Insights</span>
                </div>
                <h2 className="v2-h2">
                  Tax law, capital allocation, and exit mechanics—in plain
                  English.
                </h2>
              </div>
              <div style={{ justifySelf: "start" }}>
                <Link
                  href="/articles"
                  className="v2-link-rule v2-link-rule--light"
                >
                  All {ARTICLES.length} Publications →
                </Link>
              </div>
            </div>

            <div className="v2-insights-list">
              {featuredArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/articles/${art.slug}`}
                  className="v2-insight-row"
                >
                  <div className="v2-insight-meta">
                    <span>{art.tag}</span>
                    <span className="v2-insight-date">
                      {formatDate(art.publishedAt)}
                    </span>
                  </div>
                  <div>
                    <h3 className="v2-insight-title">{art.title}</h3>
                    <p className="v2-insight-excerpt">{art.excerpt}</p>
                  </div>
                  <div className="v2-insight-read">{art.readTime} →</div>
                </Link>
              ))}
            </div>

            <div className="v2-faq-block" id="faq">
              <div>
                <div className="v2-kicker">
                  <span className="v2-kicker-rule" />
                  <span>07 · Common Questions</span>
                </div>
                <h2 className="v2-h2">
                  Answered directly, so the first conversation stays on your
                  numbers.
                </h2>
              </div>
              <V2Faq />
            </div>
          </div>
        </section>
      </main>

      {/* ─── 08 · Consultation & Institutional Footer ─────────────────── */}
      <footer className="v2-footer">
        <div className="v2-container">
          <div className="v2-consult">
            <div>
              <div className="v2-kicker">
                <span className="v2-kicker-rule" />
                <span>Private Consultation</span>
              </div>
              <h2 className="v2-consult-title">
                Before writing another large tax check, quantify what remains on
                the table.
              </h2>
              <p className="v2-consult-sub">
                Start with a confidential, no-fee initial review. We examine
                your current structure and income trajectory and tell you
                plainly whether a meaningful planning opportunity exists.
              </p>
            </div>

            <div className="v2-consult-box">
              <Link href="/contact" className="v2-btn v2-btn--ivory">
                Request Your Free Review →
              </Link>
              <div className="v2-consult-lines">
                <span>
                  David Young:{" "}
                  <a href="tel:8013896558">801-389-6558</a>
                </span>
                <span>
                  David Edwards:{" "}
                  <a href="tel:8014996824">801-499-6824</a>
                </span>
                <span>205 26th Street STE 24 · Ogden, UT 84401</span>
              </div>
            </div>
          </div>

          <div className="v2-footer-cols">
            <div className="v2-footer-mark">
              <Wordmark />
              <p className="v2-footer-addr">
                205 26th Street STE 24
                <br />
                Ogden, Utah 84401
                <br />
                Serving Utah, the Mountain West &amp; Nationwide
              </p>
            </div>

            <div className="v2-footer-col">
              <div className="v2-footer-h">Practices</div>
              <Link href="/strategies/real-estate-cost-seg">
                Real Estate &amp; Cost Segregation
              </Link>
              <Link href="/strategies/1031-dst">1031 Exchange → DST</Link>
              <Link href="/strategies/entity-compensation">
                Entity &amp; Compensation
              </Link>
              <Link href="/strategies/energy-strategies">
                Energy Strategies
              </Link>
              <Link href="/strategies/ma-liquidity">
                M&amp;A &amp; Liquidity Events
              </Link>
              <Link href="/strategies/capital-cfo-strategy">
                Capital &amp; CFO Strategy
              </Link>
            </div>

            <div className="v2-footer-col">
              <div className="v2-footer-h">Firm</div>
              <Link href="/about">About</Link>
              <Link href="/team">Leadership &amp; Team</Link>
              <Link href="/process">Engagement Process</Link>
              <Link href="/case-study">Case Study</Link>
              <Link href="/utah-tax-strategist">Utah Tax Strategist</Link>
              <Link href="/contact">Contact</Link>
            </div>

            <div className="v2-footer-col">
              <div className="v2-footer-h">Resources</div>
              <Link href="/articles">Publications</Link>
              <Link href="/glossary">Tax Strategy Glossary</Link>
              <Link href="/tools/tax-projection">Tax Projection Tool</Link>
              <Link href="/tools/entity-comparator">Entity Comparator</Link>
              <Link href="/tools/cash-flow-runway">Cash Flow Runway</Link>
            </div>
          </div>

          <div className="v2-footer-legal">
            <p className="v2-disclosure">
              Presented for informational and illustrative purposes only; not
              financial, tax, legal, or investment advice, nor an offer or
              solicitation to buy or sell any security. Case-study details are
              anonymized and results do not guarantee future outcomes. 1031
              exchanges require strict adherence to IRS deadlines and
              qualified-intermediary rules. DST interests and other
              securities-based strategies are available only to eligible
              accredited investors through appropriately licensed
              representatives and involve risk, including loss of principal.
              Deduction treatment depends on individual facts and current law.
              Review all strategies with the appropriate tax and legal
              professionals for your circumstances.
            </p>
            <div className="v2-copyright">
              <span>© 2026 Iron Bridge Solutions. All rights reserved.</span>
              <span className="v2-copyright-links">
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
                <Link href="/accessibility">Accessibility</Link>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
