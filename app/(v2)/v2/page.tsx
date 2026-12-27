import type { Metadata } from "next";
import Link from "next/link";
import "./v2.css";
import V2Nav from "./components/V2Nav";
import V2Process from "./components/V2Process";
import V2Motion from "./components/V2Motion";

export const metadata: Metadata = {
  title: "Tax Strategy for Business Owners | Iron Bridge Solutions (v2 Preview)",
  description:
    "Know your tax bill before December 31, while you can still change it. Forward tax projections and year-end tax strategy for business owners.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

const STRATEGIES = [
  {
    code: "01",
    title: "Real Estate & Cost Segregation",
    desc: "Pull years of building depreciation into this year before December 31.",
    href: "/strategies/real-estate-cost-seg",
  },
  {
    code: "02",
    title: "1031 Exchange → DST",
    desc: "Defer gains inside the 45- and 180-day clocks, actively or passively.",
    href: "/strategies/1031-dst",
  },
  {
    code: "03",
    title: "Entity & Compensation",
    desc: "Set salary, entity structure, and retirement plans to work together.",
    href: "/strategies/entity-compensation",
  },
  {
    code: "04",
    title: "Energy Strategies",
    desc: "Energy investments with first-year deductions, for eligible accredited investors.",
    href: "/strategies/energy-strategies",
  },
  {
    code: "05",
    title: "M&A & Liquidity Events",
    desc: "Structure the sale before the LOI, while the tax outcome is still negotiable.",
    href: "/strategies/ma-liquidity",
  },
  {
    code: "06",
    title: "Capital & CFO Strategy",
    desc: "Test every tax move against cash flow, credit covenants, and runway.",
    href: "/strategies/capital-cfo-strategy",
  },
];

const STEPS = [
  {
    n: "01",
    k: "Project",
    t: "One forward tax projection",
    d: "Prior returns, year-to-date financials, and entity structure pulled into one model while the year is still open.",
  },
  {
    n: "02",
    k: "Model",
    t: "Every option, side by side",
    d: "Tax saved, cash required, timing, and risk for each option, in one model.",
  },
  {
    n: "03",
    k: "Decide",
    t: "Keep your CPA, or hand it all to us",
    d: "Work alongside your existing CPA if that relationship works, or consolidate preparation and planning under Iron Bridge.",
  },
  {
    n: "04",
    k: "Execute",
    t: "Carried through before Dec 31",
    d: "Implementation sequenced through year-end and delivered cleanly to whoever signs the return.",
  },
];

const LEDGER_ROWS = [
  {
    layer: "Entity, Compensation & Plan Design",
    deductions: "$80,000",
    saved: "−$33,000",
    remaining: "$1,175,131",
    share: 4.2,
  },
  {
    layer: "Real Estate & Cost Segregation",
    deductions: "$1,345,000",
    saved: "−$560,000",
    remaining: "$615,131",
    share: 71.7,
  },
  {
    layer: "Regulated Energy Allocation",
    deductions: "$450,000",
    saved: "−$187,938",
    remaining: "$427,193",
    share: 24.1,
  },
];

const Arrow = () => (
  <svg className="v2-btn-arrow" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path
      d="M2.5 7h9M8 3.5 11.5 7 8 10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function V2Page() {
  return (
    <div className="v2-root v2-body">
      <V2Motion />
      <V2Nav />

      {/* ─── Full-Bleed Dark Moody Hero (Founder's Bridge Photo) ─── */}
      <section className="v2-hero">
        <div className="v2-hero-media">
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet="/hero-golden-gate-mobile.webp"
              type="image/webp"
            />
            <img
              src="/hero-golden-gate.webp"
              alt="Bridge rising through coastal fog"
              width={1800}
              height={1350}
              fetchPriority="high"
              decoding="sync"
              className="v2-hero-img"
            />
          </picture>
        </div>
        <div className="v2-hero-scrim" aria-hidden="true" />

        <div className="v2-wrap v2-hero-content">
          <h1 className="v2-hero-h1">
            Know your tax bill while you can still change it.
          </h1>
          <p className="v2-hero-sub">
            We project your tax bill before December 31, then execute the plan
            that lowers it.
          </p>
          <div className="v2-hero-actions">
            <Link
              href="/contact"
              className="v2-btn v2-btn--primary"
              data-v2-magnet=""
            >
              Get a Free Tax Review
              <Arrow />
            </Link>
            <a
              href="#case-study"
              className="v2-btn v2-btn--ghost"
              data-v2-magnet=""
            >
              See the $780K Case Study
              <Arrow />
            </a>
          </div>
        </div>
      </section>

      <main>
        {/* ─── Quiet Institutional Proof Strip (Precision Tick-Up) ─── */}
        <section className="v2-proof" aria-label="Firm track record">
          <div className="v2-wrap">
            <div className="v2-proof-grid">
              <div className="v2-proof-item">
                <div
                  className="v2-proof-val"
                  data-v2-count="15"
                  data-v2-prefix="$"
                  data-v2-suffix="M+"
                  data-v2-duration="760"
                >
                  $15M+
                </div>
                <div className="v2-proof-label">Client tax savings</div>
              </div>
              <div className="v2-proof-item">
                <div
                  className="v2-proof-val"
                  data-v2-count="700"
                  data-v2-prefix="$"
                  data-v2-suffix="M+"
                  data-v2-duration="920"
                >
                  $700M+
                </div>
                <div className="v2-proof-label">Commercial loans underwritten</div>
              </div>
              <div className="v2-proof-item">
                <div
                  className="v2-proof-val"
                  data-v2-count="150"
                  data-v2-prefix="$"
                  data-v2-suffix="M+"
                  data-v2-duration="840"
                >
                  $150M+
                </div>
                <div className="v2-proof-label">Capital &amp; M&amp;A advised</div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── The Statement + 3 Quiet Outcomes ─────────────────────── */}
        <section className="v2-sec">
          <div className="v2-wrap">
            <p className="v2-statement" data-v2-anim="wipe">
              Most owners learn their tax bill in April, when nothing can
              change.{" "}
              <span>
                We model yours before December 31, alongside your CPA or as
                your whole tax team.
              </span>
            </p>

            <div className="v2-beam" data-v2-anim="beam" aria-hidden="true" />

            <div className="v2-tri">
              <div className="v2-tri-item" data-v2-anim="wipe" style={{ ["--d" as string]: "0ms" }}>
                <h3>Reduce</h3>
                <p>
                  Cut this year&apos;s bill with entity, real estate, and
                  retirement moves that must happen before December 31.
                </p>
              </div>
              <div className="v2-tri-item" data-v2-anim="wipe" style={{ ["--d" as string]: "70ms" }}>
                <h3>Compound</h3>
                <p>
                  Put what you save into assets that pay you, not into a check
                  to the IRS.
                </p>
              </div>
              <div className="v2-tri-item" data-v2-anim="wipe" style={{ ["--d" as string]: "140ms" }}>
                <h3>Diversify</h3>
                <p>
                  Most of your net worth sits in one company. Build durable
                  wealth outside it across real estate, energy, and securities.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Case Study Financial Ledger + Steel Savings Gauge ────── */}
        <section className="v2-sec v2-sec--elevated" id="case-study">
          <div className="v2-wrap">
            <div className="v2-case-top">
              <div>
                <h2 className="v2-case-headline">
                  <span>$1,208,131</span>
                  <span className="arrow" aria-hidden="true">→</span>
                  <span
                    data-v2-count="427193"
                    data-v2-start="1208131"
                    data-v2-prefix="$"
                    data-v2-duration="1100"
                  >
                    $427,193
                  </span>
                </h2>
                <p className="v2-case-context">
                  Mountain West business owner · ~$3.7M income · four operating
                  entities.
                </p>
              </div>

              <div className="v2-case-summary">
                <div>
                  <div
                    className="v2-case-kpi-v v2-case-kpi-v--iron"
                    data-v2-count="780938"
                    data-v2-prefix="$"
                    data-v2-duration="1050"
                  >
                    $780,938
                  </div>
                  <div className="v2-case-kpi-l">Year-one savings</div>
                </div>
                <div>
                  <div className="v2-case-kpi-v">
                    39.2% →{" "}
                    <span
                      data-v2-count="11.5"
                      data-v2-start="39.2"
                      data-v2-decimals="1"
                      data-v2-suffix="%"
                      data-v2-duration="1050"
                    >
                      11.5%
                    </span>
                  </div>
                  <div className="v2-case-kpi-l">Effective rate</div>
                </div>
              </div>
            </div>

            {/* Precision architectural tax-reduction gauge */}
            <div
              className="v2-gauge"
              role="img"
              data-v2-anim="gauge"
              aria-label="64.6 percent year-one tax reduced from $1,208,131 to $427,193"
            >
              <div className="v2-gauge-track">
                <div className="v2-gauge-remaining" />
                <div className="v2-gauge-saved" />
              </div>
              <div className="v2-gauge-legend">
                <span>Remaining tax · 35.4% ($427,193)</span>
                <span className="v2-gauge-legend-iron">
                  Year-one tax reduced · 64.6% ($780,938)
                </span>
              </div>
            </div>

            <table className="v2-ledger">
              <thead>
                <tr>
                  <th scope="col">Layer</th>
                  <th scope="col" className="num">
                    Deductions
                  </th>
                  <th scope="col" className="num">
                    Tax Saved
                  </th>
                  <th scope="col" className="num">
                    Remaining Tax
                  </th>
                </tr>
              </thead>
              <tbody>
                {LEDGER_ROWS.map((row, idx) => (
                  <tr key={row.layer} className="v2-ledger-row" data-v2-spot="">
                    <td>
                      <div className="v2-ledger-name">{row.layer}</div>
                      <div
                        className="v2-ledger-bar"
                        data-v2-anim="bar"
                        style={{
                          ["--share" as string]: `${row.share}%`,
                          ["--d" as string]: `${idx * 90}ms`,
                        }}
                        aria-hidden="true"
                      />
                    </td>
                    <td className="num muted">{row.deductions}</td>
                    <td className="num saved">{row.saved}</td>
                    <td className="num">{row.remaining}</td>
                  </tr>
                ))}
                <tr className="total">
                  <td>Net Year-One Result</td>
                  <td className="num">$1,875,000</td>
                  <td className="num saved">−$780,938</td>
                  <td className="num">$427,193</td>
                </tr>
              </tbody>
            </table>

            <div className="v2-case-foot">
              <span className="v2-case-note">
                Actual engagement, anonymized. Results depend on individual
                facts and do not guarantee future outcomes.
              </span>
              <Link href="/case-study" className="v2-inline-link">
                Read full case study
                <Arrow />
              </Link>
            </div>
          </div>
        </section>

        {/* ─── Six Strategies (Pointer-Tracked Iron Spotlight Rows) ─── */}
        <section className="v2-sec" id="strategies">
          <div className="v2-wrap">
            <div className="v2-list-head">
              <h2 className="v2-h2" data-v2-anim="wipe">
                Six tax strategies, modeled in one projection.
              </h2>
              <Link href="/strategies" className="v2-inline-link">
                Explore all strategies
                <Arrow />
              </Link>
            </div>

            <div className="v2-rows">
              {STRATEGIES.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="v2-row"
                  data-v2-spot=""
                >
                  <span className="v2-row-title">
                    <span className="v2-row-code" aria-hidden="true">
                      {s.code}
                    </span>
                    {s.title}
                  </span>
                  <span className="v2-row-desc">{s.desc}</span>
                  <span className="v2-row-arrow" aria-hidden="true">
                    <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Preserved Pinned Horizontal-Step Scroll Process ──────── */}
        <section className="v2-process-sec" id="process" aria-labelledby="v2-process-heading">
          <h2 id="v2-process-heading" className="sr-only">
            Four-step tax projection and execution process
          </h2>
          <V2Process steps={STEPS} />
        </section>

        <div className="v2-tools-strip-wrap">
          <div className="v2-wrap">
            <div className="v2-tools-strip">
              <span>Want to rough out your own numbers first?</span>
              <div className="v2-tools-strip-links">
                <Link href="/tools/tax-projection" className="v2-inline-link">
                  Tax Projection
                </Link>
                <Link href="/tools/entity-comparator" className="v2-inline-link">
                  Entity Comparator
                </Link>
                <Link href="/tools/cash-flow-runway" className="v2-inline-link">
                  Cash Flow Runway
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ─── Leadership & Client Perspectives ─────────────────────── */}
        <section className="v2-sec" id="team">
          <div className="v2-wrap">
            <div className="v2-list-head">
              <h2 className="v2-h2" data-v2-anim="wipe">
                Operators first.
              </h2>
              <Link href="/team" className="v2-inline-link">
                Meet the full team
                <Arrow />
              </Link>
            </div>

            <div className="v2-partners">
              <article className="v2-partner">
                <div className="v2-partner-photo" data-v2-anim="shutter">
                  <img
                    src="/team/david-young.webp"
                    alt="David Young, MBA"
                    width={560}
                    height={840}
                    fetchPriority="low"
                    decoding="async"
                  />
                </div>
                <div>
                  <h3 className="v2-partner-name">David Young, MBA</h3>
                  <div className="v2-partner-role">Managing Partner</div>
                  <p className="v2-partner-bio">
                    Underwrote $600M+ in commercial loans, worked on U.S. Air
                    Force acquisitions, scaled an energy company past $75M in
                    sales, and develops real estate.
                  </p>
                  <div className="v2-partner-direct">
                    <a href="tel:8013896558">801-389-6558</a>
                    <a href="mailto:dyoung@ironbridgesolution.com">
                      dyoung@ironbridgesolution.com
                    </a>
                  </div>
                </div>
              </article>

              <article className="v2-partner">
                <div
                  className="v2-partner-photo"
                  data-v2-anim="shutter"
                  style={{ ["--d" as string]: "90ms" }}
                >
                  <img
                    src="/team/david-edwards.webp"
                    alt="David Edwards, MBA"
                    width={560}
                    height={840}
                    fetchPriority="low"
                    decoding="async"
                  />
                </div>
                <div>
                  <h3 className="v2-partner-name">David Edwards, MBA</h3>
                  <div className="v2-partner-role">
                    Managing Partner · Series 7
                  </div>
                  <p className="v2-partner-bio">
                    Fourteen years in public accounting across $4B+ in client
                    revenue, ~$200M in financing, and $150M+ in M&amp;A, then
                    CFO through a private equity exit.
                  </p>
                  <div className="v2-partner-direct">
                    <a href="tel:8014996824">801-499-6824</a>
                    <a href="mailto:dedwards@ironbridgesolution.com">
                      dedwards@ironbridgesolution.com
                    </a>
                  </div>
                </div>
              </article>
            </div>

            <div className="v2-beam v2-beam--quotes" data-v2-anim="beam" aria-hidden="true" />

            <div className="v2-quotes">
              <figure className="v2-quote">
                <blockquote>
                  “We now have peace of mind knowing what is to come for future
                  tax payments and the best way to stay on top of those while
                  investing in ourselves and our future!”
                </blockquote>
                <figcaption>
                  <strong>Kate Jensen</strong>, Owner, Easy Emissions
                </figcaption>
              </figure>

              <figure className="v2-quote">
                <blockquote>
                  “What impressed me most was their ability to identify
                  opportunities I would have otherwise overlooked. They
                  explained complex tax concepts in a clear and practical way,
                  making it easy to understand the benefits of each strategy.”
                </blockquote>
                <figcaption>
                  <strong>Jared Devroom</strong>, SBA Loan Officer, Mountain
                  America
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ─── Closing Consultation Band ────────────────────────────── */}
        <section className="v2-cta">
          <div className="v2-wrap v2-cta-inner">
            <div>
              <h2 className="v2-h2" data-v2-anim="wipe">
                Start with a free tax review.
              </h2>
              <p className="v2-cta-sub">
                We look at your numbers and tell you plainly what is still on
                the table before December 31.
              </p>
            </div>
            <div className="v2-cta-actions">
              <Link
                href="/contact"
                className="v2-btn v2-btn--primary"
                data-v2-magnet=""
              >
                Get a Free Tax Review
                <Arrow />
              </Link>
              <div className="v2-cta-meta">
                <a href="tel:8013896558">801-389-6558</a> · Ogden, Utah ·
                Nationwide
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ─── Quiet Dark Footer ──────────────────────────────────────── */}
      <footer className="v2-footer">
        <div className="v2-wrap">
          <div className="v2-footer-top">
            <div className="v2-footer-brand">
              <img
                src="/iron-bridge-wordmark.svg"
                alt="Iron Bridge Solutions"
                width={140}
                height={52}
                loading="lazy"
                decoding="async"
              />
              <p className="v2-footer-addr">
                Iron Bridge Solutions is a tax strategy firm in Ogden, Utah
                serving business owners nationwide.
                <br />
                205 26th Street STE 24, Ogden, UT 84401
              </p>
            </div>

            <div className="v2-footer-col">
              <Link href="/strategies/real-estate-cost-seg">
                Real Estate &amp; Cost Seg
              </Link>
              <Link href="/strategies/1031-dst">1031 Exchange → DST</Link>
              <Link href="/strategies/entity-compensation">
                Entity &amp; Compensation
              </Link>
              <Link href="/strategies/energy-strategies">Energy Strategies</Link>
              <Link href="/strategies/ma-liquidity">M&amp;A &amp; Liquidity</Link>
              <Link href="/strategies/capital-cfo-strategy">
                Capital &amp; CFO
              </Link>
            </div>

            <div className="v2-footer-col">
              <Link href="/about">About</Link>
              <Link href="/team">Team</Link>
              <Link href="/process">Process</Link>
              <Link href="/case-study">Case Study</Link>
              <Link href="/utah-tax-strategist">Utah Tax Strategist</Link>
              <Link href="/contact">Contact</Link>
            </div>

            <div className="v2-footer-col">
              <Link href="/articles">Articles</Link>
              <Link href="/glossary">Tax Glossary</Link>
              <Link href="/tools">Calculators</Link>
            </div>
          </div>

          <div className="v2-footer-bottom">
            <p className="v2-disclosure">
              Presented for informational and illustrative purposes only; not
              financial, tax, legal, or investment advice, nor an offer or
              solicitation to buy or sell any security. Case-study details are
              anonymized and results do not guarantee future outcomes. 1031
              exchanges require strict adherence to IRS deadlines and
              qualified-intermediary rules. DST interests and other
              securities-based strategies are available only through
              appropriately licensed representatives and involve risk, including
              loss of principal.
            </p>
            <div className="v2-legal-row">
              <span>© 2026 Iron Bridge Solutions</span>
              <span className="v2-legal-links">
                <Link href="/privacy">Privacy</Link>
                <Link href="/terms">Terms</Link>
                <Link href="/accessibility">Accessibility</Link>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
