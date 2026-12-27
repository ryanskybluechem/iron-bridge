import type { Metadata } from "next";
import Link from "next/link";
import { Subpage, SpSection, SpProse, SpFacts, SpCta } from "../../components/Subpage";
import Reveal from "../../components/Reveal";
import FAQ from "../../components/FAQ";
import { buildPageMetadata, faqJsonLd, serviceJsonLd, type FaqItem } from "../../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "M&A & Business Sale Tax Planning Strategies",
  description:
    "Model asset vs. stock sale tax outcomes, real estate carve-outs, 1031 exchanges, installment structures, and reinvestment options before your Letter of Intent or business sale closes.",
  path: "/strategies/ma-liquidity",
  keywords: [
    "M&A tax planning",
    "business sale tax strategy",
    "asset sale vs stock sale tax",
    "pre-exit tax planning",
    "liquidity event tax advisor",
    "selling a business reduce capital gains tax",
  ],
});

const faqs: FaqItem[] = [
  {
    q: "When should a business owner start M&A tax planning before a sale?",
    a: "Ideally 12 to 24 months before going to market, and always before signing a Letter of Intent (LOI). Once an LOI locks in asset vs. equity structure, purchase price allocation, and selling entities, most high-impact tax planning levers are foreclosed.",
  },
  {
    q: "What is the tax difference between an asset sale and a stock sale?",
    a: "Buyers often prefer asset sales for stepped-up depreciation, while sellers often face ordinary-income recapture (and potential double taxation in a C-Corp) on asset sales versus predominantly long-term capital gains in a stock or equity sale. Modeling after-tax net proceeds under both structures helps negotiate price and terms.",
  },
  {
    q: "What if the operating business owns its own real estate?",
    a: "Real estate held inside or alongside a selling business can often be carved out of the operating sale, either retained for ongoing rental cash flow or sold separately into a 1031 exchange to defer capital gains and recapture.",
  },
  {
    q: "How do earnouts, rollover equity, and installment notes affect taxes?",
    a: "Installment sales and earnouts can spread gain recognition across multiple tax years, while properly structured rollover equity may allow tax-deferred participation in the buyer's platform. Each structure carries credit, timing, and interest-charge considerations that should be modeled before closing.",
  },
];

const jsonLd = [
  serviceJsonLd({
    name: "M&A & Liquidity Event Tax Planning",
    description:
      "Pre-LOI and pre-closing transaction modeling comparing asset vs. stock sale after-tax proceeds, real estate carve-outs, installment/earnout timing, and post-exit reinvestment.",
    path: "/strategies/ma-liquidity",
    serviceType: "Mergers, Acquisitions and Exit Tax Planning",
  }),
  faqJsonLd(faqs),
];

export default function Page() {
  return (
    <Subpage
      eyebrow="Strategy"
      jsonLd={jsonLd}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Strategies", href: "/strategies" },
        { label: "M&A + Liquidity Events", href: "/strategies/ma-liquidity" },
      ]}
      title={
        <>
          M&amp;A + <em className="serif">Liquidity Events</em>
        </>
      }
      lede="Most of what determines the tax outcome of a sale is decided before closing, not after. We model gain scenarios, entity consequences, real estate and reinvestment decisions while the deal terms are still open."
    >
      <SpSection>
        <Reveal>
          <div className="sp-pull">
            The tax outcome is set before the deal closes,{" "}
            <em className="serif">not after.</em>
          </div>
        </Reveal>
        <SpProse>
          <p>
            By the time a business sale, recapitalization or other liquidity
            event reaches closing, most of the decisions that determine the
            tax outcome have already been made: how the deal is structured,
            what entity is selling, and what happens to the proceeds
            afterward, which is where{" "}
            <Link href="/strategies/capital-cfo-strategy">
              capital and CFO strategy
            </Link>{" "}
            picks up. Trying to plan around the tax bill after the purchase
            agreement is signed leaves very little room to change the
            outcome. The work has to happen while the deal terms are still
            open. For what buyers examine during quality-of-earnings
            diligence, see our guide on{" "}
            <Link href="/articles/what-buyers-actually-look-at">
              what buyers look at in your last three years of books
            </Link>
            .
          </p>
        </SpProse>
        <div style={{ marginTop: 44 }}>
          <SpFacts
            items={[
              { v: "Pre-LOI", l: "Optimal window for structuring" },
              { v: "Asset vs Stock", l: "After-tax proceeds modeled" },
              { v: "$150M+", l: "Partner M&A transaction experience" },
              { v: "1031 / Carve-out", l: "Real estate exit coordination" },
            ]}
          />
        </div>
      </SpSection>

      <SpSection tone="alt">
        <div className="sp-split">
          <Reveal>
            <div className="sp-split-aside">
              <div className="sp-split-index">01</div>
              <h2 className="sp-split-title">Who this is for</h2>
            </div>
          </Reveal>
          <div>
            <SpProse>
              <p>
                This applies to owners selling all or part of a business,
                taking on a new investor or partner in a way that triggers
                gain, or otherwise facing a large, one-time liquidity event.
                It also applies earlier than most owners expect, while a deal
                is still in negotiation and the structure is still flexible.
              </p>
              <ul>
                <li>Owners in active discussions with a buyer or investor</li>
                <li>Owners considering a recapitalization or partial sale</li>
                <li>
                  Businesses where real estate, equipment or other assets sit
                  inside the entity being sold
                </li>
                <li>
                  Owners who expect meaningful proceeds and have not yet
                  planned for where they go
                </li>
              </ul>
            </SpProse>
          </div>
        </div>

        <div className="sp-split">
          <Reveal>
            <div className="sp-split-aside">
              <div className="sp-split-index">02</div>
              <h2 className="sp-split-title">What we model</h2>
            </div>
          </Reveal>
          <div>
            <SpProse>
              <p>
                We build gain scenarios under the deal structures actually on
                the table, an asset sale versus a stock or equity sale, and
                how each is taxed differently at the entity and owner level.
                We look at whether real estate inside the business should be
                separated from the transaction, including whether a{" "}
                <Link href="/strategies/1031-dst">1031 exchange</Link> makes
                sense for it, what an installment structure or earnout does
                to the timing of the gain, and how charitable giving or
                reinvestment strategies might offset part of the liability.
                The goal is a clear picture of after-tax proceeds under each
                realistic structure before agreeing to one.
              </p>
            </SpProse>
          </div>
        </div>

        <div className="sp-split">
          <Reveal>
            <div className="sp-split-aside">
              <div className="sp-split-index">03</div>
              <h2 className="sp-split-title">
                Why the order of decisions matters
              </h2>
            </div>
          </Reveal>
          <div>
            <SpProse>
              <p>
                Some of the most effective planning here, entity
                restructuring, charitable structures and reinvestment
                vehicles, needs lead time to set up correctly, and generally
                cannot be layered in after a letter of intent is signed.
                Bringing tax and legal review into the{" "}
                <Link href="/process">process</Link> early, alongside the deal
                team, is what keeps these options available instead of
                foreclosed by the time the deal is done.
              </p>
            </SpProse>
          </div>
        </div>

        <div className="sp-callout">
          <strong>The tax outcome is set before the deal closes.</strong>{" "}
          Entity restructuring, charitable structures and reinvestment
          vehicles need lead time to set up correctly, and in most cases
          cannot be layered in once a letter of intent is signed.
        </div>
      </SpSection>

      <SpSection>
        <div className="section-eyebrow">Related</div>
        <h2 className="sp-split-title">Where these decisions connect</h2>
        <div className="sp-cards">
          <Reveal delay={0}>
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
          </Reveal>
          <Reveal delay={60}>
            <Link className="sp-card" href="/strategies/1031-dst">
              <span className="sp-card-num">02</span>
              <span className="sp-card-t">1031 Exchange → DST</span>
              <span className="sp-card-d">
                Coordinate the QI, 45-day identification clock, 180-day close
                and replacement options, including passive DST solutions for
                eligible accredited investors.
              </span>
              <span className="sp-card-cta">Read more →</span>
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <Link className="sp-card" href="/process">
              <span className="sp-card-num">03</span>
              <span className="sp-card-t">Our Process</span>
              <span className="sp-card-d">
                One forward tax projection, every strategy modeled side by
                side, the right team chosen, then execution before December
                31.
              </span>
              <span className="sp-card-cta">Read more →</span>
            </Link>
          </Reveal>
        </div>
      </SpSection>

      <SpSection>
        <SpProse>
          <p>
            Deduction and gain treatment depends on individual facts and
            current law, and should be reviewed with the tax and legal
            professionals responsible for your return.
          </p>
        </SpProse>
      </SpSection>

      <SpSection>
        <div className="section-head">
          <div className="section-eyebrow">Side-by-side comparison</div>
          <h2 className="section-title">
            Asset sale vs.{" "}
            <em className="serif">stock or equity sale.</em>
          </h2>
        </div>
        <div className="sp-table-wrap">
          <table className="sp-table">
            <caption>
              Pre-LOI deal structure tradeoffs modeled before purchase terms lock in
            </caption>
            <thead>
              <tr>
                <th scope="col">Factor</th>
                <th scope="col">Asset Sale</th>
                <th scope="col">Stock / Equity Sale</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Seller tax character</th>
                <td>Mixed: ordinary income on depreciation recapture, inventory &amp; AR; capital gain on goodwill</td>
                <td>Predominantly long-term capital gain on equity held &gt;1 year (look-through rules can apply to partnerships)</td>
              </tr>
              <tr>
                <th scope="row">C-Corp double taxation</th>
                <td>High risk: tax at corporate level + second tax on shareholder distribution</td>
                <td>Single layer of tax at shareholder level (potential §1202 QSBS exclusion if qualified)</td>
              </tr>
              <tr>
                <th scope="row">Buyer tax preference</th>
                <td>Strongly preferred: stepped-up tax basis and fresh depreciation/amortization</td>
                <td>Less preferred (unless §338(h)(10) or §336(e) election is negotiated)</td>
              </tr>
              <tr>
                <th scope="row">Real estate carve-out / 1031</th>
                <td>Often separated cleanly to retain or 1031 exchange into replacement real estate / DST</td>
                <td>Requires pre-LOI structuring if real estate sits inside the selling entity</td>
              </tr>
              <tr>
                <th scope="row">IRS reporting</th>
                <td>IRC §1060 purchase price allocation on Form 8594 (both sides must agree)</td>
                <td>Schedule D / Form 8949 (and §751 hot-asset statements for partnerships)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </SpSection>

      <SpSection tone="alt">
        <div className="section-head">
          <div className="section-eyebrow">Frequently asked</div>
          <h2 className="section-title">
            M&amp;A &amp; exit <em className="serif">questions.</em>
          </h2>
        </div>
        <FAQ items={faqs} />
      </SpSection>

      <SpCta />
    </Subpage>
  );
}
