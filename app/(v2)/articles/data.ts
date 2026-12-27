/**
 * Article content for /articles/[slug]. Body is a structured block list
 * so the renderer doesn't need MDX or a markdown parser. Inline italics
 * via the <em class="serif"> convention used elsewhere in the brand.
 */

export type Block =
  | { type: "p"; html: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string };

export type AuthorId = "david-young" | "david-edwards";

export interface Article {
  slug: string;
  tag: string;
  title: string;
  /** Optional shorter SERP <title> (layout template appends "| Iron Bridge Solutions"). */
  seoTitle?: string;
  excerpt: string;
  readTime: string;
  publishedAt: string; // ISO date
  updatedAt?: string; // ISO date
  keywords?: string[];
  body: Block[];
  authorId?: AuthorId;
  authorName?: string;
  authorBioHtml?: string;
  sources?: string[];
}

const BIO_DAVID_YOUNG =
  '<a href="/team#david-young">David Young, MBA</a> is Co-Founder and Managing Partner of Iron Bridge Solutions in Ogden, Utah. After underwriting $600M+ in commercial loans, scaling an energy company past $75M in sales, and developing real estate, he builds forward tax projections and multi-layer tax plans for business owners nationwide. Reach him at <a href="mailto:dyoung@ironbridgesolution.com">dyoung@ironbridgesolution.com</a>.';

const BIO_DAVID_EDWARDS =
  '<a href="/team#david-edwards">David Edwards, MBA</a> is Co-Founder and Managing Partner of Iron Bridge Solutions and a Series 7 licensed tax strategist. He spent 14 years in public accounting covering $4B+ in client revenue, ~$200M in financing, and $150M+ in M&amp;A before serving as CFO through a private equity exit. Reach him at <a href="mailto:dedwards@ironbridgesolution.com">dedwards@ironbridgesolution.com</a>.';

export const ARTICLES: Article[] = [
  {
    slug: "utah-ptet-salt-cap-workaround-guide",
    tag: "Utah tax strategy",
    title: "Utah Pass-Through Entity Tax (PTET): How Business Owners Bypass the SALT Cap in 2026",
    seoTitle: "Utah PTET Election (2026): Bypass the Federal SALT Cap",
    excerpt:
      "Even with the 2026 federal SALT cap at $40,400, the phase-down above $505,000 hits high-earning Utah owners hard. Here is how Utah's Pass-Through Entity Tax (PTET) election turns state income tax into a full federal business deduction.",
    readTime: "7 min read",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-25",
    keywords: [
      "Utah PTET election 2026",
      "Utah Code 59-10-1403.2 PTET",
      "Utah pass-through entity tax workaround",
      "SALT cap phase-down 505000",
      "Utah S-Corp state tax deduction",
    ],
    authorId: "david-young",
    authorName: "David Young, MBA",
    authorBioHtml: BIO_DAVID_YOUNG,
    body: [
      {
        type: "p",
        html: 'For profitable <a href="/utah-tax-strategist">Utah business owners</a> operating through an S-Corporation or partnership, one of the cleanest, lowest-risk federal tax reductions available sits right in Utah state law: the <strong>Utah Pass-Through Entity Tax (PTET) election</strong> under Utah Code §59-10-1403.2 (enacted via 2022 HB 444).',
      },
      {
        type: "p",
        html: 'Many owners assumed the 2025 federal tax law, which lifted the individual State and Local Tax (SALT) deduction cap from $10,000 to $40,000 for 2025 ($40,400 in 2026), eliminated the need for PTET planning. For households earning above $505,000 in 2026 ($500,000 in 2025), that assumption is costly. Above that modified adjusted gross income threshold, the higher cap phases down sharply back toward $10,000. A properly timed Utah PTET payment bypasses the personal SALT cap <em class="serif">entirely.</em>',
      },
      {
        type: "quote",
        text: "Paying Utah income tax through your pass-through entity instead of your personal return turns a capped personal expense into an uncapped federal business deduction.",
      },
      { type: "h2", text: "How Utah PTET actually works under IRS Notice 2020-75" },
      {
        type: "p",
        html: "Under IRS Notice 2020-75, when a partnership or S-Corporation elects to pay state income tax directly at the entity level, that state tax payment is deductible by the business in computing ordinary federal business income, meaning it reduces the owner's federal K-1 taxable income dollar for dollar without touching Schedule A or the individual SALT cap.",
      },
      {
        type: "list",
        items: [
          "<strong>Entity pays Utah tax:</strong> The S-Corp or partnership pays Utah's flat state income tax on Utah-sourced pass-through income on behalf of its individual owners.",
          "<strong>Federal K-1 drops:</strong> The business deducts the full state tax payment on Form 1120-S or Form 1065, lowering federal taxable income at the owner's top marginal bracket (up to 37%).",
          "<strong>Owner receives a Utah credit:</strong> Each owner claims a nonrefundable Utah state tax credit (with a 5-year carryforward) on their personal Utah return for their share of the PTET paid, preventing double state taxation.",
        ],
      },
      { type: "h2", text: "The real-dollar math for a Utah owner earning $1.5M" },
      {
        type: "p",
        html: "Consider a Utah S-Corporation owner with $1,500,000 of Utah pass-through profit. At Utah's flat income tax rate, the state tax on that business profit is roughly $68,000. Paid personally, the owner is above the SALT phase-down and loses almost the entire federal deduction on that $68,000. Paid via a timely Utah PTET election before year-end (for a cash-basis business), deducting that ~$68,000 at a 37% top federal bracket saves roughly <strong>$25,000+ in federal income tax</strong>, without buying a new asset, changing operations, or taking investment risk.",
      },
      { type: "h2", text: "Three traps that ruin a Utah PTET election" },
      {
        type: "list",
        items: [
          "<strong>Missing the December 31 cash-basis payment cutoff:</strong> For cash-basis S-Corps and partnerships, the federal deduction only lands in the current tax year if the Utah PTET payment is actually made on or before December 31, not when the return is filed in March.",
          "<strong>Single-member LLCs (disregarded entities):</strong> A single-member LLC taxed as a sole proprietorship cannot elect PTET. Restructuring into an S-Corp or multi-member partnership inside an <a href=\"/strategies/entity-compensation\">integrated entity design</a> is required first.",
          "<strong>Multi-state sourcing &amp; resident credits:</strong> Owners with operations across Utah, Idaho, Wyoming, Colorado, or Nevada must confirm how resident credit rules treat out-of-state PTET payments so credits aren't stranded.",
        ],
      },
      {
        type: "p",
        html: 'PTET is rarely the only lever on the table, but it is almost always one of the easiest layers to model inside a <a href="/tools/tax-projection">Q3 or Q4 forward tax projection</a> alongside <a href="/strategies/real-estate-cost-seg">cost segregation</a> and <a href="/strategies/entity-compensation">retirement plan stacking</a>.',
      },
    ],
    sources: [
      'Internal Revenue Service, Notice 2020-75 (Forthcoming Regulations Regarding the Deductibility of Payments by Partnerships and S Corporations for Certain State and Local Income Taxes). <a href="https://www.irs.gov/pub/irs-drop/n-20-75.pdf" target="_blank" rel="noopener">irs.gov/pub/irs-drop/n-20-75.pdf</a>',
      'Utah State Tax Commission, “SALT Report / Pass-Through Entity Tax FAQ” (Utah Code §59-10-1403.2, enacted via 2022 HB 444). <a href="https://tax.utah.gov/training/salt-faq" target="_blank" rel="noopener">tax.utah.gov/training/salt-faq</a>',
      'Utah Legislature, Utah Code §59-10-1403.2 (Income Tax Revisions / Pass-Through Entity Tax Election). <a href="https://le.utah.gov/xcode/Title59/Chapter10/59-10-S1403.2.html" target="_blank" rel="noopener">le.utah.gov</a>',
    ],
  },
  {
    slug: "asset-sale-vs-stock-sale-business-exit-taxes",
    tag: "M&A",
    title: "Asset Sale vs. Stock Sale: How Deal Structure Changes What You Keep After Selling a Business",
    seoTitle: "Asset Sale vs. Stock Sale Taxes: Business Exit Guide",
    excerpt:
      "Two buyers can offer the exact same $10 million purchase price and leave you hundreds of thousands of dollars apart after taxes. Here is how IRC §1060 allocation, C-Corp double tax, and real estate carve-outs work before LOI.",
    readTime: "9 min read",
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-25",
    keywords: [
      "asset sale vs stock sale tax",
      "selling a business tax planning",
      "IRC Section 1060 Form 8594",
      "Section 338(h)(10) election",
      "pre-LOI M&A tax strategy",
    ],
    authorId: "david-edwards",
    authorName: "David Edwards, MBA",
    authorBioHtml: BIO_DAVID_EDWARDS,
    body: [
      {
        type: "p",
        html: 'When a founder receives two Letters of Intent, both offering $10 million for the company, it is tempting to judge them on headline price and cash at close. In practice, the single line specifying <strong>asset purchase</strong> versus <strong>stock (or equity) purchase</strong> can shift your net after-tax proceeds by <em class="serif">seven figures.</em>',
      },
      {
        type: "p",
        html: 'Why? Because buyers and sellers have directly opposite tax incentives, and once you sign an LOI specifying deal structure, your leverage to re-trade tax consequences disappears. That is why <a href="/strategies/ma-liquidity">M&amp;A and liquidity tax planning</a> belongs at the table alongside your investment banker and M&amp;A attorney, before terms are signed.',
      },
      {
        type: "quote",
        text: "Headline purchase price is vanity. After-tax cash wired to your balance sheet is the only number you keep.",
      },
      { type: "h2", text: "Why buyers push for an asset sale, and what it costs the seller" },
      {
        type: "p",
        html: "In an asset sale, the buyer acquires individual business assets (equipment, inventory, customer lists, goodwill) at fair market value. That gives the buyer a fresh, stepped-up tax basis, allowing immediate 100% bonus depreciation on qualifying tangible equipment and 15-year amortization on goodwill under IRC Section 197, while leaving legacy entity liabilities behind.",
      },
      {
        type: "p",
        html: "For the seller, however, an asset sale triggers <strong>IRC Section 1060 purchase price allocation</strong> on IRS Form 8594. Every dollar allocated to depreciated equipment (Section 1245 depreciation recapture), inventory, accounts receivable, or a non-compete agreement is taxed at <strong>ordinary federal income tax rates (up to 37%)</strong> rather than long-term capital gains (20% + 3.8% NIIT). Worse, if the selling company is a <strong>C-Corporation</strong>, an asset sale triggers two layers of tax: 21% corporate federal tax (plus state corporate tax) inside the company, followed by a second dividend/liquidation tax when net proceeds distribute to the owners.",
      },
      { type: "h2", text: "Why sellers prefer a stock or equity sale" },
      {
        type: "p",
        html: "In a stock sale, the buyer buys your shares directly. For a C-Corporation owner, that eliminates corporate-level double taxation, and if the shares qualify as <strong>Qualified Small Business Stock (QSBS) under IRC Section 1202</strong>, a substantial portion of the gain may be excluded from federal tax altogether. For an S-Corporation owner, a stock sale typically converts almost the entire gain to long-term capital gains (unless the parties negotiate an <strong>IRC §338(h)(10)</strong> or §336(e) election treating the stock purchase as a deemed asset sale for tax purposes, in which case sellers often negotiate a cash \"gross-up\" to offset their higher tax bill).",
      },
      { type: "h2", text: "Four pre-LOI levers that protect after-tax proceeds" },
      {
        type: "list",
        items: [
          "<strong>Negotiate Form 8594 allocation early:</strong> Pushing more allocation toward goodwill (capital gain) rather than heavily depreciated fixed assets or consulting/non-compete agreements (ordinary income) directly lowers seller tax.",
          "<strong>Carve out owned real estate:</strong> If your company operates out of a building you own, keeping the building outside the operating sale, either holding it for long-term rent or selling it separately into a <a href=\"/strategies/1031-dst\">1031 exchange or DST</a>, can defer hundreds of thousands in capital gains and depreciation recapture.",
          "<strong>Model installment notes, earnouts, and rollover equity:</strong> Spreading gain across tax years under IRC §453 or structuring tax-deferred rollover equity into the buyer's platform changes both bracket exposure and reinvestment timing.",
          "<strong>Clean up quality of earnings 24 months ahead:</strong> Tax structuring only works at full valuation when your books survive diligence, see our guide on <a href=\"/articles/what-buyers-actually-look-at\">what buyers actually look at in your last three years of books</a>.",
        ],
      },
      {
        type: "p",
        html: 'Before signing an LOI, run every competing offer through an after-tax proceeds model alongside your <a href="/strategies/capital-cfo-strategy">post-exit capital and liquidity plan</a> so you negotiate from net dollars, not gross headlines.',
      },
    ],
    sources: [
      'Internal Revenue Service, “Sale of a Business” (IRC §1060 &amp; Form 8594 Asset Acquisition Statement). <a href="https://www.irs.gov/businesses/small-businesses-self-employed/sale-of-a-business" target="_blank" rel="noopener">irs.gov/businesses/small-businesses-self-employed/sale-of-a-business</a>',
      'Internal Revenue Service, “Publication 537: Installment Sales” (IRC §453). <a href="https://www.irs.gov/publications/p537" target="_blank" rel="noopener">irs.gov/publications/p537</a>',
      'Internal Revenue Service, “Instructions for Form 8023” (IRC §338(h)(10) Deemed Asset Sale Elections). <a href="https://www.irs.gov/forms-pubs/about-form-8023" target="_blank" rel="noopener">irs.gov/forms-pubs/about-form-8023</a>',
    ],
  },
  {
    slug: "cost-segregation-bonus-depreciation-guide",
    tag: "Real estate",
    title: "Cost Segregation & 100% Bonus Depreciation in 2026: A Business Owner's Guide",
    seoTitle: "Cost Segregation & 100% Bonus Depreciation (2026 Guide)",
    excerpt:
      "How engineering cost segregation reclassifies 20–35% of a commercial building into 5-, 7-, and 15-year schedules, and the placed-in-service and passive-loss rules that decide whether you keep the deduction.",
    readTime: "8 min read",
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-25",
    keywords: [
      "cost segregation study 2026",
      "100% bonus depreciation real estate",
      "placed in service deadline",
      "Form 3115 look-back cost segregation",
      "self-rental grouping active income",
    ],
    authorId: "david-young",
    authorName: "David Young, MBA",
    authorBioHtml: BIO_DAVID_YOUNG,
    body: [
      {
        type: "p",
        html: 'When a business owner buys a $2.5 million warehouse, clinic, or multifamily building, the default IRS depreciation schedule spreads that deduction over 39 years for commercial property or 27.5 years for residential rentals. Under straight-line depreciation, year-one tax relief is modest. With an engineering-based <a href="/strategies/real-estate-cost-seg">cost segregation study</a> paired with 100% bonus depreciation, year-one deductions frequently jump by <em class="serif">five to ten times.</em>',
      },
      {
        type: "p",
        html: "The building itself does not change. What changes is when the IRS allows you to recover the cost, turning a slow 39-year drip into immediate cash flow you can redeploy today instead of sending to the Treasury.",
      },
      {
        type: "quote",
        text: "Cost segregation does not invent deductions. It moves deductions you already own from year thirty-nine to year one.",
      },
      { type: "h2", text: "What a cost segregation study actually reclassifies" },
      {
        type: "p",
        html: "Under the Modified Accelerated Cost Recovery System (MACRS) and the IRS Cost Segregation Audit Techniques Guide, a building is not one monolithic 39-year asset. Engineers inspect construction drawings, appraisals, and site improvements to carve out components into shorter recovery periods:",
      },
      {
        type: "list",
        items: [
          "<strong>5-year personal property:</strong> specialty electrical and plumbing serving equipment, carpeting, cabinetry, dedicated HVAC, accent lighting, and security systems.",
          "<strong>7-year property:</strong> specialized fixtures and certain office or trade-specific equipment.",
          "<strong>15-year land improvements:</strong> parking lots, curbing, exterior lighting, fencing, signage, drainage, and landscaping.",
          "<strong>27.5- or 39-year structural shell:</strong> foundation, roof, load-bearing walls, and core building systems.",
        ],
      },
      {
        type: "p",
        html: "Depending on property type, medical offices, car washes, restaurants, self-storage, and light industrial buildings often segregate higher than plain shells, roughly 20% to 35% of the depreciable building basis (excluding land) typically moves into 5-, 7-, and 15-year buckets.",
      },
      { type: "h2", text: "Why 2026 changed the math: 100% bonus depreciation is back" },
      {
        type: "p",
        html: 'For the prior few years, bonus depreciation under IRC Section 168(k) was phasing down, 60% in 2024 and originally scheduled for 40% in 2025. The One Big Beautiful Bill Act, signed in July 2025, restored <strong>100% bonus depreciation permanently</strong> for qualifying property with a recovery period of 20 years or less. That means every dollar an engineering study moves into 5-, 7-, or 15-year MACRS property can potentially be expensed in <em class="serif">year one.</em>',
      },
      {
        type: "p",
        html: 'On a $2 million depreciable building where 25% ($500,000) qualifies for 5- and 15-year schedules, 100% bonus depreciation puts a $500,000 deduction into year one, roughly $185,000 to $210,000 in immediate federal and state tax savings for a top-bracket owner. You can see how this exact layer drove $560,000 of year-one tax savings in our <a href="/case-study">anonymized Mountain West case study</a>.',
      },
      { type: "h2", text: "The placed-in-service rule: closing is not enough" },
      {
        type: "p",
        html: "One of the most expensive mistakes owners make in December is assuming that closing on a building before December 31 guarantees the deduction for that tax year. Under IRS rules, depreciation begins when the asset is <strong>placed in service</strong>, meaning it is ready and available for its specifically assigned business or rental function.",
      },
      {
        type: "p",
        html: "A newly built facility waiting on a certificate of occupancy until January 4 is a next-year deduction. A rental property undergoing a gut rehab that cannot legally be leased on December 31 is not in service yet. That is why Iron Bridge models acquisitions inside a <a href=\"/tools/tax-projection\">forward tax projection</a> months before closing rather than discovering the gap in March.",
      },
      { type: "h2", text: "Can you use the loss against active business or W-2 income?" },
      {
        type: "p",
        html: "Creating a $500,000 paper loss is only half the battle. Under IRC Section 469, rental real estate losses are passive by default, which means they generally only offset passive income unless one of three planning pathways applies:",
      },
      {
        type: "list",
        items: [
          "<strong>Self-rental grouping:</strong> You own the building in an LLC and lease it to your own active operating business, and make a proper Section 469 grouping election so the real estate depreciation offsets operating business profit.",
          "<strong>Real Estate Professional Status (REPS):</strong> You or your spouse spend more than 750 hours per year, and more than half of total personal services time, in real property trades or businesses, and materially participate in the rentals.",
          "<strong>Short-term rental material participation:</strong> Properties with an average guest stay of 7 days or less (or 30 days or less with significant personal services) where you meet IRS material participation tests.",
        ],
      },
      {
        type: "p",
        html: "Every one of these pathways requires contemporaneous documentation and careful coordination with your <a href=\"/strategies/entity-compensation\">entity structure</a>. Missing a grouping election or failing to track hours can trap a six-figure deduction as a suspended passive loss.",
      },
      { type: "h2", text: "Already own the building? Look-back studies with Form 3115" },
      {
        type: "p",
        html: "If you bought or built a commercial or rental property two, five, or ten years ago and depreciated it straight-line, you did not miss the window. An engineering look-back study paired with <strong>IRS Form 3115</strong> (Application for Change in Accounting Method) lets you claim the entire cumulative missed depreciation as a Section 481(a) adjustment in the current tax year, without amending a single prior return.",
      },
      {
        type: "p",
        html: 'Before ordering a study or wiring earnest money, test the depreciation against your exit horizon (depreciation recapture can later be deferred with a <a href="/strategies/1031-dst">1031 exchange</a>), your <a href="/strategies/capital-cfo-strategy">lender debt covenants</a>, and your total <a href="/process">forward tax projection</a>.',
      },
    ],
    sources: [
      'Internal Revenue Service, “Cost Segregation Audit Techniques Guide.” <a href="https://www.irs.gov/businesses/cost-segregation-audit-techniques-guide" target="_blank" rel="noopener">irs.gov/businesses/cost-segregation-audit-techniques-guide</a>',
      'Internal Revenue Service, “Publication 946: How To Depreciate Property” (IRC §168 MACRS &amp; placed-in-service rules). <a href="https://www.irs.gov/publications/p946" target="_blank" rel="noopener">irs.gov/publications/p946</a>',
      'Internal Revenue Service, “Publication 925: Passive Activity and At-Risk Rules” (IRC §469). <a href="https://www.irs.gov/publications/p925" target="_blank" rel="noopener">irs.gov/publications/p925</a>',
      'Tax Foundation, “FAQ: The One Big Beautiful Bill Act Tax Changes.” <a href="https://taxfoundation.org/research/all/federal/one-big-beautiful-bill-act-tax-changes" target="_blank" rel="noopener">taxfoundation.org/research/all/federal/one-big-beautiful-bill-act-tax-changes</a>',
    ],
  },
  {
    slug: "1031-exchange-dst-deadlines-guide",
    tag: "Real estate",
    title: "1031 Exchange to DST: The 45-Day Clock, IRS Rules, and When Passive Makes Sense",
    seoTitle: "1031 Exchange to DST: 45-Day Clock & IRS Rules Guide",
    excerpt:
      "Selling appreciated commercial or investment real estate can trigger 30%+ in federal, NIIT, depreciation recapture, and state taxes. Here is how IRC §1031 and Rev. Rul. 2004-86 DSTs work, and the deadlines that kill rushed exchanges.",
    readTime: "8 min read",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-25",
    keywords: [
      "1031 exchange to DST",
      "Delaware Statutory Trust rules",
      "45 day 1031 identification rule",
      "Rev Rul 2004-86",
      "qualified intermediary 1031 exchange",
    ],
    authorId: "david-edwards",
    authorName: "David Edwards, MBA",
    authorBioHtml: BIO_DAVID_EDWARDS,
    body: [
      {
        type: "p",
        html: 'For business owners and investors who have held real estate for a decade, especially properties that benefited from <a href="/strategies/real-estate-cost-seg">cost segregation and accelerated depreciation</a>, a straight sale can be a shock. Between federal long-term capital gains (up to 20%), the 3.8% Net Investment Income Tax, 25% unrecaptured Section 1250 depreciation recapture, and state income taxes, a third or more of your equity can vanish on closing day.',
      },
      {
        type: "p",
        html: 'An <a href="/strategies/1031-dst">IRC Section 1031 like-kind exchange</a> allows you to defer those taxes by rolling proceeds into qualifying replacement real estate. When an owner wants tax deferral without signing up for another ten years of tenants, roof leaks, and personal loan guarantees, a <strong>Delaware Statutory Trust (DST)</strong> is often the replacement vehicle worth modeling.',
      },
      {
        type: "quote",
        text: "The 45-day clock does not care that your lender delayed underwriting or your inspection turned up a bad roof.",
      },
      { type: "h2", text: "The three non-negotiable IRS 1031 rules" },
      {
        type: "p",
        html: "Section 1031 is unforgiving on procedure. Miss a single mechanical requirement and the entire gain becomes taxable in the year of sale:",
      },
      {
        type: "list",
        items: [
          "<strong>Engage a Qualified Intermediary (QI) before closing:</strong> Sale proceeds must transfer directly from the closing agent to an independent QI. If funds touch your account, even for an hour, constructive receipt disqualifies the exchange.",
          "<strong>45 calendar days to identify:</strong> From the date your relinquished property closes, you have exactly 45 calendar days to deliver a written, unambiguous identification of replacement property to your QI (typically using the 3-Property Rule or the 200% Rule).",
          "<strong>180 calendar days to close:</strong> You must close on the identified replacement property within 180 calendar days of the original sale (or by your tax return due date including extensions, if earlier).",
        ],
      },
      { type: "h2", text: "Equal or greater value, and the debt-replacement trap" },
      {
        type: "p",
        html: "To defer 100% of your tax liability, you must generally reinvest all net equity proceeds AND acquire replacement property of equal or greater total value, replacing any debt paid off at sale with equal or greater debt (or adding fresh cash). Any cash left over or debt reduction not offset by fresh cash is treated as taxable <strong>boot</strong>.",
      },
      {
        type: "p",
        html: "Owners selling a building inside a broader <a href=\"/strategies/ma-liquidity\">business sale or M&amp;A liquidity event</a> frequently run into this exact trap: they carve out the real estate properly, close the sale, and only then discover how hard it is to source, underwrite, and finance a replacement building inside 45 days.",
      },
      { type: "h2", text: "How a Delaware Statutory Trust (DST) solves the clock and management problem" },
      {
        type: "p",
        html: "Under <strong>IRS Revenue Ruling 2004-86</strong>, a beneficial interest in a properly structured DST is treated as direct ownership of real estate for Section 1031 purposes. Instead of buying a single building yourself, you acquire a fractional interest in institutional-grade commercial real estate (multifamily, industrial, medical, or net-lease properties) already underwritten, financed with non-recourse debt, and professionally managed.",
      },
      {
        type: "list",
        items: [
          "<strong>Speed inside the 45-day window:</strong> Because properties are pre-packaged and debt is already in place, DST closings can often execute in days rather than months, serving as either the primary replacement or a backup identification.",
          "<strong>Exact debt and equity matching:</strong> DST offerings carry defined loan-to-value ratios, making it easier to absorb odd equity and debt balances down to the dollar without triggering boot.",
          "<strong>Diversification and zero landlord duties:</strong> Proceeds can be split across multiple DSTs, asset classes, and geographies with no day-to-day management or personal debt guarantees.",
        ],
      },
      { type: "h2", text: "Tradeoffs, eligibility, and risks to weigh honestly" },
      {
        type: "p",
        html: "A DST is not a universal solution. Under Revenue Ruling 2004-86 (the IRS \"Seven Deadly Sins\"), a DST trustee cannot renegotiate leases, raise new capital, or refinance debt after offering close. Furthermore, DST interests are <strong>regulated securities</strong> available only to eligible accredited investors through appropriately licensed representatives. They are illiquid, typically carry a 5- to 10-year hold period, include offering and management fees, and involve investment risk including loss of principal.",
      },
      {
        type: "p",
        html: 'The right way to evaluate a 1031 or DST is before your relinquished property goes under contract, modeling a straight taxable sale, a direct replacement purchase, a DST allocation, and alternative strategies inside <a href="/process">one forward tax projection</a> so every number is clear before the 45-day clock ever starts.',
      },
    ],
    sources: [
      'Internal Revenue Service, “Like-Kind Exchanges: Real Estate Tax Tips” (IRC §1031). <a href="https://www.irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips" target="_blank" rel="noopener">irs.gov/businesses/small-businesses-self-employed/like-kind-exchanges-real-estate-tax-tips</a>',
      'Internal Revenue Service, Revenue Ruling 2004-86 (Delaware Statutory Trust qualification under IRC §1031). <a href="https://www.irs.gov/pub/irs-drop/rr-04-86.pdf" target="_blank" rel="noopener">irs.gov/pub/irs-drop/rr-04-86.pdf</a>',
      'U.S. Securities and Exchange Commission, “Accredited Investors: Investor Bulletin.” <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-3" target="_blank" rel="noopener">investor.gov</a>',
    ],
  },
  {
    slug: "s-corp-reasonable-compensation-qbi-retirement",
    tag: "Entity design",
    title: "S-Corp Reasonable Compensation, QBI & Cash Balance Plans: Modeling All Three Together",
    seoTitle: "S-Corp Reasonable Compensation, QBI & Cash Balance Plans",
    excerpt:
      "Cutting your S-Corp salary to save payroll tax can quietly cost you far more in lost Section 199A QBI deductions and retirement plan room. Here is how to model all three levers in one equation.",
    readTime: "7 min read",
    publishedAt: "2026-11-12",
    updatedAt: "2026-12-25",
    keywords: [
      "S-Corp reasonable compensation 2026",
      "QBI deduction W-2 wage limit",
      "cash balance plan S-Corp owner",
      "IRC Section 199A strategy",
      "S-Corp salary vs distribution",
    ],
    authorId: "david-edwards",
    authorName: "David Edwards, MBA",
    authorBioHtml: BIO_DAVID_EDWARDS,
    body: [
      {
        type: "p",
        html: 'Almost every S-Corporation owner has heard the standard cocktail-party tax tip: <em class="serif">pay yourself the lowest W-2 salary you can get away with and take the rest as distributions to avoid payroll tax.</em> For a solo consultant netting $140,000, that intuition is often directionally right. For an owner netting $500,000 to $2,000,000+, it is frequently dead wrong.',
      },
      {
        type: "p",
        html: 'At higher profit levels, officer W-2 wages sit at the center of three interlocking tax equations: FICA payroll taxes, the 20% Qualified Business Income (QBI) deduction under IRC Section 199A, and maximum qualified retirement contributions. Optimizing one lever while ignoring the other two leaves tens of thousands of dollars on the table. That is why Iron Bridge models <a href="/strategies/entity-compensation">entity structure, compensation, and retirement plans</a> as a single system.',
      },
      {
        type: "quote",
        text: "A $50,000 cut in W-2 salary saves about $1,900 in Medicare tax, and can easily cost $10,000+ in lost QBI and retirement deductions.",
      },
      { type: "h2", text: "Lever 1: Payroll tax, and why the savings shrink above the Social Security cap" },
      {
        type: "p",
        html: "Below the annual Social Security wage base, every dollar shifted from W-2 wages to S-Corp distributions avoids 15.3% in combined employer/employee FICA tax (12.4% Social Security + 2.9% Medicare). Once an owner's W-2 wages cross the Social Security wage base, however, the incremental payroll tax on additional wages drops to just 2.9% Medicare (plus 0.9% Additional Medicare Tax above $250,000 married filing jointly / $200,000 single), roughly 3.8% combined.",
      },
      {
        type: "p",
        html: 'You can test the baseline payroll vs. corporate tax spread immediately in our <a href="/tools/entity-comparator">Entity Structure Comparator</a>, then layer in the two multipliers below.',
      },
      { type: "h2", text: "Lever 2: The permanent 20% QBI deduction and the W-2 wage limit" },
      {
        type: "p",
        html: "Made permanent under the 2025 tax legislation, IRC Section 199A lets eligible pass-through owners deduct up to 20% of Qualified Business Income. Above the income phase-in thresholds, however, the QBI deduction for non-SSTB businesses is capped at the greater of <strong>50% of W-2 wages paid by the business</strong>, or 25% of W-2 wages plus 2.5% of qualified property basis.",
      },
      {
        type: "p",
        html: "If your business has few employees and you artificially suppress your own S-Corp W-2 salary, you directly starve your W-2 wage base, shrinking a 20% federal deduction worth up to 37 cents on the dollar just to save 3.8% in Medicare tax. In many high-income, low-headcount S-Corps, raising officer wages to roughly 28.5% of pre-salary profit unlocks the maximum Section 199A deduction.",
      },
      { type: "h2", text: "Lever 3: Stacking 401(k), profit sharing, and cash balance plans" },
      {
        type: "p",
        html: "Retirement plan limits are also anchored to W-2 compensation, not K-1 distributions. Under IRS IR-2025-111 for 2026, employee 401(k) deferrals reach $24,500 ($32,500 at age 50+; $35,750 for ages 60–63), and employer profit-sharing contributions can add up to 25% of eligible W-2 wages up to the annual defined-contribution ceiling. Layering a <strong>cash balance defined-benefit plan</strong> on top can shelter an additional $100,000 to $300,000+ per year for older, high-earning owners, often cutting taxable income right back below key phaseout thresholds.",
      },
      { type: "h2", text: "IRS reasonable compensation defense and December 31 deadlines" },
      {
        type: "p",
        html: "Beyond tax optimization, the IRS requires S-Corp shareholder-employees to pay themselves reasonable compensation for services rendered before taking distributions, weighing duties performed, time committed, industry benchmarks, and company revenue. Documenting that benchmark in writing protects the entity under audit.",
      },
      {
        type: "list",
        items: [
          "<strong>Before December 31:</strong> Final W-2 payroll adjustments and employee 401(k) salary deferrals must run through payroll.",
          "<strong>Plan adoption &amp; actuarial modeling:</strong> Cash balance plans require actuarial design and census testing across any employees well before year-end so funding obligations fit your <a href=\"/strategies/capital-cfo-strategy\">cash flow plan</a>.",
          "<strong>Multi-entity groups:</strong> Owners operating two or more entities must coordinate aggregation rules, controlled-group retirement testing, and management fees together, exactly how Layer 1 operated in our <a href=\"/case-study\">$780K tax savings case study</a>.",
        ],
      },
    ],
    sources: [
      'Internal Revenue Service, “S Corporation Compensation and Medical Insurance Issues.” <a href="https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues" target="_blank" rel="noopener">irs.gov/businesses/small-businesses-self-employed/s-corporation-compensation-and-medical-insurance-issues</a>',
      'Internal Revenue Service, “Qualified Business Income Deduction” (IRC §199A). <a href="https://www.irs.gov/newsroom/qualified-business-income-deduction" target="_blank" rel="noopener">irs.gov/newsroom/qualified-business-income-deduction</a>',
      'Internal Revenue Service, “401(k) limit increases to $24,500 for 2026, IRA limit increases to $7,500” (IR-2025-111). <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noopener">irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500</a>',
    ],
  },
  {
    slug: "2025-filed-2026-still-draft",
    tag: "Tax strategy",
    title: "2025 is filed. 2026 is still a draft.",
    excerpt:
      "Your last return is a history book. Your next one is still negotiable: if you run a forward tax projection while there is still time to act.",
    readTime: "7 min read",
    publishedAt: "2026-09-17",
    updatedAt: "2026-12-25",
    keywords: [
      "fourth quarter tax planning 2026",
      "One Big Beautiful Bill Act tax changes",
      "forward tax projection",
      "2026 401k limits",
      "year end business tax strategy",
    ],
    body: [
      {
        type: "p",
        html: 'Somewhere around October 15, a very specific kind of relief settles over business owners. The extended 2025 return is finally out the door. The CPA stops emailing. The shoebox goes back in the closet. And the tax bill, whatever it turned out to be, becomes <em class="serif">a sunk cost.</em>',
      },
      {
        type: "p",
        html: "Here is the uncomfortable truth behind that relief: by the time you filed, there was almost nothing left to decide. A tax return is a history book. Every number on it was locked in on December 31, and the months of extension work that followed were mostly about reporting the past accurately, not changing it.",
      },
      {
        type: "p",
        html: 'The 2026 return is a different animal. As of this writing, it is still a draft. There are roughly 15 weeks left in the year, and nearly every lever that matters is still movable. If you own a business, earn well, or hold real estate, the most valuable tax conversation you will have all year is the one that happens <em class="serif">right now,</em> not next April.',
      },
      {
        type: "quote",
        text: "The number on your last return was already decided. The number on the next one is still up to you.",
      },
      { type: "h2", text: "The extension trap" },
      {
        type: "p",
        html: 'The IRS is clear that an extension gives you until October 15 to file without penalties, and just as clear that <a href="https://www.irs.gov/forms-pubs/extension-of-time-to-file-your-tax-return" target="_blank" rel="noopener">the extension is only for filing your return</a>. It is not an extension to pay, and it certainly is not an extension to plan.',
      },
      {
        type: "p",
        html: 'That distinction gets lost in practice. Owners who extend often spend the summer in a holding pattern, waiting to see what 2025 “came out to” before thinking about 2026. By the time the answer arrives, the year is three-quarters gone. The result is a permanent cycle of looking backward: filing late, learning the number, being frustrated by the number, and repeating the process. We wrote about the fix in <a href="/articles/june-1st-projection">the June 1st projection</a>: move the meeting forward, while the year is still negotiable.',
      },
      {
        type: "p",
        html: 'Breaking that cycle means treating the fall as the beginning of the tax year rather than the end of the last one. A <a href="/tools/tax-projection">forward tax projection</a> built now still has runway. One built in March is an autopsy.',
      },
      { type: "h2", text: "Why 2026 is not a normal year" },
      {
        type: "p",
        html: 'Most years, the fourth quarter is about timing income and expenses at the margins. This year the rulebook itself changed. The One Big Beautiful Bill Act, signed in July 2025, restored 100 percent bonus depreciation on a permanent basis, made the 20 percent qualified business income deduction permanent, restored immediate expensing of domestic research costs, and lifted the federal estate exemption to $15 million per person for 2026. It also raised the state and local tax deduction cap to $40,000, with a phase-down above $500,000 of income and a scheduled revert to $10,000 in 2030. See the <a href="https://taxfoundation.org/research/all/federal/one-big-beautiful-bill-act-tax-changes" target="_blank" rel="noopener">Tax Foundation summary of the changes</a>.',
      },
      {
        type: "p",
        html: 'Every one of those provisions is a planning decision, not a filing decision. Bonus depreciation only helps if the equipment, vehicle, or building improvement is <a href="/strategies/real-estate-cost-seg">placed in service before year-end</a>. The QBI deduction only reaches its full 20 percent if your taxable income, wages paid, and <a href="/strategies/entity-compensation">entity structure line up</a>: which means the S-corp salary and the retirement contribution have to be set before December, not reconstructed in March. The SALT phase-down means a six-figure owner may keep the full $40,000 deduction with a modest income shift that is only possible while the year is still open.',
      },
      {
        type: "p",
        html: 'Retirement plans tell the same story. The IRS raised the 2026 401(k) deferral limit to $24,500, the age-50 catch-up to $8,000, and the special age 60 to 63 catch-up to $11,250. See <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noopener">IRS IR-2025-111</a>. For an owner with no employees, a solo 401(k) or cash balance plan layered on top can shelter several times that amount. But the plan has to exist by year-end and the payroll deferrals have to actually run through payroll. A great idea discovered in April is just a story about what could have been.',
      },
      { type: "h2", text: "What a fourth-quarter plan actually looks like" },
      {
        type: "p",
        html: 'A real projection, not a guess, is the starting point. Take year-to-date income through September, annualize it honestly, and layer in the fourth-quarter items you already know about: the distribution you are planning, the equipment you have been putting off, the <a href="/strategies/1031-dst">property closing scheduled for November</a>. That is what our <a href="/tools/tax-projection">tax projection model</a> is built to do: one decision model, not five disconnected tactics.',
      },
      {
        type: "list",
        items: [
          "Is your reasonable compensation set at the level that maximizes both the QBI deduction and your retirement contribution room?",
          "Should a planned purchase move up 60 days to land in 2026, or is next year the better home for it?",
          "Does a Roth conversion make sense in a year where you have unusual deductions to absorb it?",
          "Are your estimated payments tracking the projection, or are you about to be surprised by an underpayment penalty on top of the tax itself?",
        ],
      },
      {
        type: "p",
        html: 'None of these are exotic strategies. They are ordinary decisions that only work in one direction: forward. That is why our <a href="/process">process runs project, model, decide, execute</a>: in that order, before the deadlines close. You can see the math in <a href="/case-study">a $1.2M bill cut by $780K</a>, not because of one clever move, but because five ordinary moves were sequenced in time.',
      },
      { type: "h2", text: "Do this before Thanksgiving" },
      {
        type: "p",
        html: "The practical window for most of this closes in early December. Retirement plan documents take time. Equipment has to be delivered and placed in service, not just ordered. Entity elections have effective dates. Charitable contributions of appreciated stock require a transfer, not a promise. The earlier the projection is built, the more options stay on the table.",
      },
      {
        type: "p",
        html: 'If your 2025 return just went out the door, congratulations. Now schedule the 2026 meeting before the relief wears off. Filing is hygiene. Planning needs <em class="serif">runway.</em>',
      },
    ],
    authorId: "david-young",
    authorName: "David Young, MBA",
    authorBioHtml: BIO_DAVID_YOUNG,
    sources: [
      'Internal Revenue Service, “Extension of Time to File Your Tax Return.” <a href="https://www.irs.gov/forms-pubs/extension-of-time-to-file-your-tax-return" target="_blank" rel="noopener">irs.gov/forms-pubs/extension-of-time-to-file-your-tax-return</a>',
      'Internal Revenue Service, “401(k) limit increases to $24,500 for 2026, IRA limit increases to $7,500” (IR-2025-111, Nov. 13, 2025). <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noopener">irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500</a>',
      'Tax Foundation, “FAQ: The One Big Beautiful Bill Act Tax Changes.” <a href="https://taxfoundation.org/research/all/federal/one-big-beautiful-bill-act-tax-changes" target="_blank" rel="noopener">taxfoundation.org/research/all/federal/one-big-beautiful-bill-act-tax-changes</a>',
    ],
  },
  {
    slug: "june-1st-projection",
    tag: "Tax strategy",
    title: "The June 1st projection: why timing beats tactics",
    excerpt:
      "Most owner-operators meet their tax bill in April. We meet ours in June of the prior year. Six months changes what's possible.",
    readTime: "6 min read",
    publishedAt: "2026-04-15",
    updatedAt: "2026-12-25",
    keywords: [
      "mid-year tax projection",
      "June 1st tax planning",
      "proactive tax strategy vs tax filing",
      "business owner tax deadlines",
    ],
    authorId: "david-young",
    authorName: "David Young, MBA",
    authorBioHtml: BIO_DAVID_YOUNG,
    body: [
      {
        type: "p",
        html: 'The first conversation we have with a new client almost always lands in the same place: <em class="serif">why didn\'t we know this in April?</em>',
      },
      {
        type: "p",
        html: "It's a fair question, but it points at the wrong problem. The reason your last tax return surprised you wasn't a missed deduction or a sloppy CPA. The reason was timing. By the time most business owners sit down with a return, the year is already locked. The entity is the entity. The owner comp is what it was. The depreciation schedule has already played out. There's nothing left to engineer.",
      },
      {
        type: "p",
        html: "That's not a tax problem. That's a calendar problem.",
      },
      { type: "h2", text: "What changes when you know in June" },
      {
        type: "p",
        html: 'Iron Bridge runs a single sequence with every client: a CFO-grade <a href="/tools/tax-projection">forward tax projection</a> delivered by June 1st of the current tax year. Six months before anyone is filing anything, you know, within a tight margin, what your federal liability will look like under your current trajectory.',
      },
      {
        type: "p",
        html: 'That date is not arbitrary. By June, half your year is in the books and the second half is still negotiable. Bonus depreciation timing, Section 179 sequencing, R&amp;D credit qualifying activity, retirement plan funding, <a href="/strategies/entity-compensation">owner comp restructuring</a>, <a href="/strategies/real-estate-cost-seg">real-estate cost-segregation studies</a>, multi-state apportionment cleanup. Every one of those moves has a lead time. Some of them are 30 days. Some are nine months. None of them can happen in March of the following year.',
      },
      { type: "h2", text: "The tactics owners reach for in April" },
      {
        type: "p",
        html: 'The reason "tax tactics" feels unsatisfying is that the only tactics left when April hits are the small ones. SEP-IRA contributions. A few last-minute charitable bunches. Maybe an extension that buys you eighteen extra weeks of compounding interest on a payment you already owe.',
      },
      {
        type: "p",
        html: "Real planning happens in Q2 and Q3 of the same year, not Q1 of the next.",
      },
      { type: "h2", text: "What it looks like in practice" },
      {
        type: "p",
        html: 'A manufacturing client we modeled last year was on track for $340K in federal liability. That projection landed in their inbox the first week of June. Over the next seven months we executed five sequenced moves: an entity restructure that shifted the comp profile, a cost-segregation study on a new facility purchase, accelerating depreciation on $1.2M of new equipment, an R&amp;D credit study, and a defined-benefit plan layered on top of the existing 401(k). Final liability: $182K. See a larger multi-entity example in our <a href="/case-study">$780K tax savings case study</a>.',
      },
      {
        type: "quote",
        text: "The savings weren't in any single move. They were in the lead time.",
      },
      { type: "h2", text: "What it doesn't look like" },
      {
        type: "p",
        html: 'Aggressive shelters. Offshore structures. The sort of "strategies" that look great in a marketing slide and terrible under audit. The CPAs we coordinate with are the ones our clients already have. Our job is to give them a position to file from, not to blow it up. Walk through how we coordinate in the <a href="/process">Iron Bridge four-step process</a>.',
      },
      { type: "h2", text: "The bottom line" },
      {
        type: "p",
        html: 'If your tax conversations only happen in spring, you\'re not doing tax planning. You\'re doing tax filing. Filing is hygiene. Planning needs <em class="serif">runway.</em> Six months of it.',
      },
    ],
    sources: [
      'Internal Revenue Service, “Estimated Taxes” (quarterly payment &amp; safe-harbor rules). <a href="https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes" target="_blank" rel="noopener">irs.gov/businesses/small-businesses-self-employed/estimated-taxes</a>',
      'Internal Revenue Service, “Publication 946: How To Depreciate Property” (Section 179 &amp; bonus depreciation timing). <a href="https://www.irs.gov/publications/p946" target="_blank" rel="noopener">irs.gov/publications/p946</a>',
    ],
  },
  {
    slug: "distributions-vs-reinvest",
    tag: "Cash flow",
    title: "When to take distributions vs. reinvest: a CFO framework",
    excerpt:
      "The owner-operator's hardest recurring decision. A four-question framework that takes the emotion out.",
    readTime: "9 min read",
    publishedAt: "2026-03-22",
    updatedAt: "2026-12-25",
    keywords: [
      "owner distributions vs reinvesting profits",
      "CFO capital allocation framework",
      "small business cash flow strategy",
      "retained earnings vs owner distributions",
    ],
    authorId: "david-edwards",
    authorName: "David Edwards, MBA",
    authorBioHtml: BIO_DAVID_EDWARDS,
    body: [
      {
        type: "p",
        html: "Every quarter, somewhere on a private partner call or a profit-share sheet, the same question gets asked: how much do we take out, and how much do we leave in?",
      },
      {
        type: "p",
        html: "It's one of those decisions that feels like it should be easy and almost never is. Distributions feel safe. You've already paid tax on them, the cash is liquid, and you control it personally. Reinvestment feels strategic, but only if the business is actually a better place to park capital than your other options.",
      },
      {
        type: "p",
        html: "Most owner-operators we meet have spent years answering the question by feel. Some take everything that's not nailed down. Some leave too much in and starve their personal balance sheet. Both extremes are common, and both leave money on the table.",
      },
      { type: "h2", text: "The four questions" },
      {
        type: "p",
        html: "We use the same framework with every client. Four questions, in this order:",
      },
      {
        type: "list",
        items: [
          "What is the business's incremental return on retained capital, after tax?",
          'What is your alternative, the "patient capital" rate of return outside the business?',
          "What is your personal liquidity floor?",
          "What is the tax friction on either path?",
        ],
      },
      {
        type: "p",
        html: "The order matters. The first two compare two real investments. The second two layer in constraints.",
      },
      { type: "h2", text: "Walk through it" },
      {
        type: "p",
        html: "Suppose your business retains $500K and reinvests it into a new facility that will produce $90K of incremental EBITDA per year. After your effective tax rate, that's roughly a 12–13% after-tax return on the retained capital. That's your business rate.",
      },
      {
        type: "p",
        html: 'Now your "patient capital" alternative, say a diversified taxable portfolio with a 7% expected after-tax real return. That\'s your alt rate.',
      },
      {
        type: "p",
        html: "Business 12% &gt; alt 7%, so reinvest? Not yet.",
      },
      {
        type: "p",
        html: 'Question three: do you have a six-month personal liquidity cushion already? If not, the first dollar comes home regardless of return profile. We\'ve seen brilliant operators get squeezed by a personal cash-flow event because every dollar was working "in the business."',
      },
      {
        type: "p",
        html: 'Question four: does the reinvestment qualify for <a href="/strategies/real-estate-cost-seg">accelerated depreciation</a>, an R&amp;D credit, or a Section 179 election? If yes, the after-tax return on the business side just got better. If not, the comparison is closer than it looks. That intersection of capital allocation and tax is the core of our <a href="/strategies/capital-cfo-strategy">Capital + CFO Strategy</a> work.',
      },
      { type: "h2", text: "What we see most often" },
      {
        type: "p",
        html: "Two patterns repeat. Operators with strong businesses take too little out, and they hit their forties and discover their entire net worth is illiquid. Operators with thinner businesses take too much out, and underinvest in the very thing that funds the lifestyle.",
      },
      {
        type: "p",
        html: 'The framework is meant to surface where you sit, not to give you a number. The number is downstream of the conversation, and it should always be tested against your <a href="/tools/cash-flow-runway">24-month cash flow runway</a> and <a href="/strategies/entity-compensation">entity compensation structure</a>.',
      },
      { type: "h2", text: "One more thing" },
      {
        type: "p",
        html: 'Don\'t make this decision once a year. Make it every quarter, against a rolling 24-month forecast you trust. The math doesn\'t change much. <em class="serif">The inputs do.</em>',
      },
    ],
    sources: [
      'U.S. Small Business Administration, “Manage Your Business Finances.” <a href="https://www.sba.gov/business-guide/manage-your-business/manage-your-finances" target="_blank" rel="noopener">sba.gov/business-guide/manage-your-business/manage-your-finances</a>',
      'Internal Revenue Service, “S Corporation Stock and Debt Basis” (distribution taxability rules). <a href="https://www.irs.gov/businesses/small-businesses-self-employed/s-corporation-stock-and-debt-basis" target="_blank" rel="noopener">irs.gov/businesses/small-businesses-self-employed/s-corporation-stock-and-debt-basis</a>',
    ],
  },
  {
    slug: "what-buyers-actually-look-at",
    tag: "M&A",
    title: "What buyers actually look at in your last three years of books",
    excerpt:
      "Not what you think. Three things buyers prioritize, and what to clean up two years before you go to market.",
    readTime: "12 min read",
    publishedAt: "2026-02-10",
    updatedAt: "2026-12-25",
    keywords: [
      "quality of earnings preparation",
      "selling a business EBITDA addbacks",
      "M&A financial due diligence",
      "preparing books before business exit",
    ],
    authorId: "david-edwards",
    authorName: "David Edwards, MBA",
    authorBioHtml: BIO_DAVID_EDWARDS,
    body: [
      {
        type: "p",
        html: 'We\'ve sat on both sides of mid-market deal tables for fifteen years. The single most expensive mistake we see sellers make is preparing the wrong things for diligence, and waiting until after a Letter of Intent is signed to start <a href="/strategies/ma-liquidity">M&amp;A and liquidity tax planning</a>.',
      },
      {
        type: "p",
        html: 'Owners spend months sharpening their pitch deck, polishing their growth narrative, rehearsing the management roadshow. None of that survives contact with a buyer\'s quality-of-earnings team. By the time the QOE comes back, the price has been re-cut twice and the deal terms have shifted from "8x trailing" to "7x with an earnout."',
      },
      {
        type: "p",
        html: "What buyers actually examine, and what survives QOE, is rarely what sellers prepare for.",
      },
      { type: "h2", text: "Three things, in order" },
      {
        type: "p",
        html: 'First: the <em class="serif">quality</em> of the revenue line. Not the size of it. Not the growth rate. The quality.',
      },
      {
        type: "p",
        html: "That means: customer concentration. Recurring vs. one-time. Contract length. Renewal rates. Pricing power evidence. The kind of revenue that justifies a multiple is repeatable, defensible, and not concentrated in a handful of relationships that will leave with you when you do.",
      },
      {
        type: "p",
        html: 'Second: the <em class="serif">legitimacy</em> of EBITDA addbacks. Every seller hands the buyer an "adjusted EBITDA" schedule with a list of one-time and owner-related expenses added back. The sophisticated buyer rejects 30–50% of those addbacks on first pass. The gap between what you claim and what the buyer accepts is the gap between your asking price and your closing price.',
      },
      {
        type: "p",
        html: "Third: how clean the books are versus how clean they look. Cash basis vs. accrual. Revenue recognition consistency. Balance-sheet movements that don't tie. Inventory that's been sitting untouched for two years. Receivables that should have been written off three quarters ago. Buyers don't penalize messy books. They discount them.",
      },
      { type: "h2", text: "What you can actually fix" },
      {
        type: "p",
        html: "Two years before you go to market is when this work matters. Six months before market is too late.",
      },
      {
        type: "list",
        items: [
          "Diversify revenue concentration deliberately, even at slightly lower margins.",
          "Tighten contracts. Move month-to-month customers to annual where you can.",
          "Move from cash-basis to accrual at least 24 months before the trailing-twelve-months window the buyer will examine.",
          "Audit your addback schedule against a buyer's lens, not yours. Get a third party to red-team it.",
          "Get clean financials by an outside firm, not necessarily a Big Four audit, but reviewed financials that establish a baseline.",
          'Model the tax consequences of an asset sale vs. equity sale, and any real estate carve-out or <a href="/strategies/1031-dst">1031 exchange</a>, before deal terms lock in.',
        ],
      },
      { type: "h2", text: "What buyers don't care about" },
      {
        type: "p",
        html: "Your origin story. Your team chemistry. Your culture deck. The things you'd talk about at a conference are not the things they'll pay for.",
      },
      {
        type: "p",
        html: 'It sounds cynical. It\'s actually freeing. Once you accept that diligence is a financial exercise, you stop trying to win it with a narrative and start winning it with documentation, and a <a href="/strategies/capital-cfo-strategy">CFO-grade financial model</a> that holds up under buyer scrutiny.',
      },
      { type: "h2", text: "The compounding mistake" },
      {
        type: "p",
        html: "The owner who sells at 6.5x what they expected to sell at 8x didn't get unlucky. They got under-prepared. The work that closes the gap is two years of slow, unsexy hygiene. Not a polished deck.",
      },
      {
        type: "quote",
        text: "Start now. Not when the banker is at the door.",
      },
    ],
    sources: [
      'Internal Revenue Service, “Sale of a Business” (IRC §1060 asset allocation &amp; Form 8594 rules). <a href="https://www.irs.gov/businesses/small-businesses-self-employed/sale-of-a-business" target="_blank" rel="noopener">irs.gov/businesses/small-businesses-self-employed/sale-of-a-business</a>',
      'Financial Accounting Standards Board (FASB), “Revenue from Contracts with Customers (Topic 606)” (accrual revenue recognition). <a href="https://www.fasb.org" target="_blank" rel="noopener">fasb.org</a>',
    ],
  },
];

export function findArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

/** Estimate plain-text word count from structured article blocks for Article JSON-LD. */
export function countArticleWords(article: Article): number {
  const raw = article.body
    .map((b) => {
      if (b.type === "p") return b.html.replace(/<[^>]+>/g, " ");
      if (b.type === "h2") return b.text;
      if (b.type === "quote") return `${b.text} ${b.attribution ?? ""}`;
      if (b.type === "list")
        return b.items.map((it) => it.replace(/<[^>]+>/g, " ")).join(" ");
      return "";
    })
    .join(" ");
  return raw.trim().split(/\s+/).filter(Boolean).length;
}

/** Format an ISO date as e.g. "April 15, 2026". */
export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
