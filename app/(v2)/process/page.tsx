import type { Metadata } from "next";
import Link from "next/link";
import { Subpage, SpSection, SpCta } from "../components/Subpage";
import Reveal from "../components/Reveal";
import MaskReveal from "../components/MaskReveal";
import { buildPageMetadata, howToJsonLd } from "../lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "4-Step Forward Tax Projection & Execution Process",
  description:
    "How Iron Bridge Solutions reduces business owner tax bills before December 31: Project liability, Model every strategy side by side, Decide the right CPA team, and Execute.",
  path: "/process",
  keywords: [
    "forward tax projection process",
    "how tax strategy works",
    "year end tax planning process",
    "CPA collaboration tax strategist",
  ],
});

const processJsonLd = howToJsonLd({
  name: "How Iron Bridge Solutions Builds and Executes a Forward Tax Strategy",
  description:
    "Four-step proactive tax planning process completed before December 31: Project, Model, Decide, and Execute.",
  path: "/process",
  steps: [
    {
      name: "Project — Build one forward tax projection",
      text: "Combine prior returns, year-to-date financials, entity structure, and projected income into a single forward tax projection while the tax year is still open.",
    },
    {
      name: "Model — Quantify every eligible option side by side",
      text: "Compare eligible strategies—real estate cost segregation, 1031 DSTs, entity and compensation design, retirement plans, energy allocations, and M&A moves—on tax saved, cash required, timing, risk, and long-term economics.",
    },
    {
      name: "Decide — Align the right tax team around the plan",
      text: "Keep your current CPA if that relationship works (Iron Bridge coordinates directly alongside them), or transition tax preparation and planning into one integrated Iron Bridge team.",
    },
    {
      name: "Execute — Sequence every move before December 31",
      text: "Track funding, closings, plan adoption, and placed-in-service deadlines through year-end and deliver clean documentation directly to whoever signs the return.",
    },
  ],
});

const steps = [
  {
    num: "01",
    k: "Project",
    t: "One forward tax projection",
    d: (
      <>
        <p>
          Every engagement starts the same way, with one model instead of a
          pile of separate documents. Prior returns, current financials,
          entity structure and projected income are pulled together into a
          single forward tax projection, built while the tax year is still
          open. That timing is the entire point. A projection built in
          January of the following year is a history lesson. A projection
          built in the third quarter, while income, entities and cash are
          still in motion, is a decision tool.
        </p>
        <p>
          The projection produces one number: what you are on track to owe.
          From there, we can start asking a more useful question, which is
          not &quot;what happened&quot; but &quot;what can still change
          before it does.&quot;
        </p>
        <p>
          Want a starting number before a full engagement? Rough out a first
          pass with the{" "}
          <Link href="/tools/tax-projection">tax projection tool</Link>.
        </p>
      </>
    ),
  },
  {
    num: "02",
    k: "Model",
    t: "Every option, side by side",
    d: (
      <>
        <p>
          A single number is not a plan. Once we know what you are on track
          to owe, we quantify the strategies that could reduce it and put
          them next to each other: tax saved, cash required, timing, risk
          and long-term economics for each option, modeled against your
          actual facts rather than presented as generic tactics. Every
          option is pulled from{" "}
          <Link href="/strategies">the strategy areas we model</Link>.
        </p>
        <p>
          This is also where options get ruled out. Some strategies look
          attractive on paper but require more cash than makes sense for
          your situation, or carry timing and risk that does not fit. The
          goal is not to find a reason to do everything. It is to find out
          what is actually worth doing, and let go of the rest before it
          costs you time or capital.
        </p>
      </>
    ),
  },
  {
    num: "03",
    k: "Decide",
    t: "Choose the right team around the plan",
    d: (
      <>
        <p>
          A plan only works if the people responsible for filing understand
          it. If your relationship with your current CPA is working, it
          stays in place. We coordinate the projection and strategy directly
          with them, and there is no forced switch. Many engagements run
          exactly this way, with Iron Bridge bringing the forward-looking
          modeling and the existing CPA handling preparation.
        </p>
        <p>
          If that relationship is not delivering the proactive planning you
          want, transitioning tax preparation and planning to Iron Bridge is
          the other path. Either way, the decision at this stage is about
          who is best positioned to carry the plan through to the return,
          not about starting over. Read more about{" "}
          <Link href="/about">who is on the Iron Bridge team</Link>.
        </p>
      </>
    ),
  },
  {
    num: "04",
    k: "Execute",
    t: "Carry it through to year-end",
    d: (
      <>
        <p>
          A strategy that is decided but not implemented saves nothing. The
          execute step sequences implementation through year-end and tracks
          what has to be funded, closed or placed in service, and by when.
          Some moves require capital to be committed, some require a
          transaction to close, and some require an asset to be in service
          before the calendar turns. We track each one against its own
          deadline rather than treating year-end as a single cutoff.
        </p>
        <p>
          Throughout execution, the strategy stays connected to whoever
          actually signs the return, whether that is your current CPA or
          Iron Bridge&apos;s tax team, so the modeling done earlier in the
          year shows up correctly on the filing.
        </p>
      </>
    ),
  },
];

export default function ProcessPage() {
  return (
    <Subpage
      eyebrow="The Iron Bridge process"
      jsonLd={processJsonLd}
      title={
        <>
          Project. Model. Decide. <em className="serif">Execute.</em>
        </>
      }
      lede="The first objective is clarity: what is the current tax exposure, what is still executable, and what is worth doing economically?"
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Process", href: "/process" },
      ]}
    >
      <SpSection>
        <div className="sp-steps">
          {steps.map((s, i) => (
            <Reveal key={s.num} delay={i * 80}>
              <div className="sp-step">
                <div>
                  <div className="sp-step-num">{s.num}</div>
                  <div className="sp-step-k">{s.k}</div>
                </div>
                <div>
                  <h2 className="sp-step-t">{s.t}</h2>
                  <div className="sp-step-d">{s.d}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </SpSection>

      <SpSection tone="dark">
        <MaskReveal>
          <h2 className="sp-band-title">
            Most of the menu closes on{" "}
            <em className="serif">December 31.</em>
          </h2>
          <p className="sp-band-note">
            For most strategies, the hard deadline is December 31, and
            several require lead time before that date to fund, close or
            place an asset in service.
          </p>
        </MaskReveal>
      </SpSection>

      <SpSection tone="alt">
        <div className="section-head">
          <div className="section-eyebrow">Annual planning calendar</div>
          <h2 className="section-title">
            When tax planning options <em className="serif">actually close.</em>
          </h2>
        </div>
        <div className="sp-table-wrap">
          <table className="sp-table">
            <caption>
              Calendar-year business owner tax planning deadlines
            </caption>
            <thead>
              <tr>
                <th scope="col">Window</th>
                <th scope="col">Key Actions</th>
                <th scope="col">Why Lead Time Matters</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Q1 (Jan – Mar 15)</th>
                <td>S-Corp elections (Form 2553), prior-year employer retirement funding, annual strategy reset</td>
                <td>Standard S-Corp election window closes 2 months and 15 days into the tax year</td>
              </tr>
              <tr>
                <th scope="row">Q2 (Apr – Jun 1)</th>
                <td>Mid-year forward tax projection, entity &amp; compensation modeling, M&amp;A pre-LOI prep</td>
                <td>Half the year is visible while 6+ months remain to execute real estate, entity, or plan moves</td>
              </tr>
              <tr>
                <th scope="row">Q3 (Jul – Sep 30)</th>
                <td>Real estate acquisition underwriting, cost segregation scoping, cash balance plan actuarial design</td>
                <td>Engineering studies, lender underwriting, and qualified plan census testing take weeks</td>
              </tr>
              <tr>
                <th scope="row">Q4 (Oct – Dec 31)</th>
                <td>Final Q4 projection, payroll &amp; 401(k) deferrals, placed-in-service closings, PTET payments, energy subscriptions</td>
                <td>Hard cutoff on December 31 for placed-in-service depreciation, W-2 wages, and cash-basis payments</td>
              </tr>
            </tbody>
          </table>
        </div>
        <Reveal>
          <div className="sp-callout">
            <strong>
              The earlier the projection exists, the more of the menu is
              still open.
            </strong>{" "}
            See the full sequence applied in the{" "}
            <Link href="/case-study">case study</Link>.
          </div>
        </Reveal>
      </SpSection>

      <SpCta />
    </Subpage>
  );
}
