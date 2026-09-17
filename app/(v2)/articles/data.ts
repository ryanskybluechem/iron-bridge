/**
 * Article content for /articles/[slug]. Body is a structured block list
 * so the renderer doesn't need MDX or a markdown parser. Inline italics
 * via the &lt;em class="serif"&gt; convention used elsewhere in the brand.
 */

export type Block =
  | { type: "p"; html: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string };

export interface Article {
  slug: string;
  tag: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedAt: string; // ISO date
  body: Block[];
  authorName?: string;
  authorBioHtml?: string;
  sources?: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: "2025-filed-2026-still-draft",
    tag: "Tax strategy",
    title: "2025 is filed. 2026 is still a draft.",
    excerpt:
      "Your last return is a history book. Your next one is still negotiable — if you run a forward tax projection while there is still time to act.",
    readTime: "7 min read",
    publishedAt: "2026-09-17",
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
        html: 'Every one of those provisions is a planning decision, not a filing decision. Bonus depreciation only helps if the equipment, vehicle, or building improvement is <a href="/strategies/real-estate-cost-seg">placed in service before year-end</a>. The QBI deduction only reaches its full 20 percent if your taxable income, wages paid, and <a href="/strategies/entity-compensation">entity structure line up</a> — which means the S-corp salary and the retirement contribution have to be set before December, not reconstructed in March. The SALT phase-down means a six-figure owner may keep the full $40,000 deduction with a modest income shift that is only possible while the year is still open.',
      },
      {
        type: "p",
        html: 'Retirement plans tell the same story. The IRS raised the 2026 401(k) deferral limit to $24,500, the age-50 catch-up to $8,000, and the special age 60 to 63 catch-up to $11,250. See <a href="https://www.irs.gov/newsroom/401k-limit-increases-to-24500-for-2026-ira-limit-increases-to-7500" target="_blank" rel="noopener">IRS IR-2025-111</a>. For an owner with no employees, a solo 401(k) or cash balance plan layered on top can shelter several times that amount. But the plan has to exist by year-end and the payroll deferrals have to actually run through payroll. A great idea discovered in April is just a story about what could have been.',
      },
      { type: "h2", text: "What a fourth-quarter plan actually looks like" },
      {
        type: "p",
        html: 'A real projection, not a guess, is the starting point. Take year-to-date income through September, annualize it honestly, and layer in the fourth-quarter items you already know about: the distribution you are planning, the equipment you have been putting off, the <a href="/strategies/1031-dst">property closing scheduled for November</a>. That is what our <a href="/tools/tax-projection">tax projection model</a> is built to do — one decision model, not five disconnected tactics.',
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
        html: 'None of these are exotic strategies. They are ordinary decisions that only work in one direction: forward. That is why our <a href="/process">process runs project, model, decide, execute</a> — in that order, before the deadlines close. You can see the math in <a href="/case-study">a $1.2M bill cut by $780K</a>, not because of one clever move, but because five ordinary moves were sequenced in time.',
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
    authorName: "Dave Young",
    authorBioHtml:
      'Dave Young is the founder of Iron Bridge Solutions, where he builds forward-looking tax projections and executive tax plans for business owners, executives, and real estate investors. Reach him at <a href="mailto:dyoung@ironbridgesolution.com">dyoung@ironbridgesolution.com</a> or at <a href="/">ironbridgesolution.com</a>.',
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
        html: "Iron Bridge runs a single sequence with every client: a CFO-grade tax projection delivered by June 1st of the current tax year. Six months before anyone is filing anything, you know, within a tight margin, what your federal liability will look like under your current trajectory.",
      },
      {
        type: "p",
        html: "That date is not arbitrary. By June, half your year is in the books and the second half is still negotiable. Bonus depreciation timing, Section 179 sequencing, R&amp;D credit qualifying activity, retirement plan funding, owner comp restructuring, real-estate cost-segregation studies, multi-state apportionment cleanup. Every one of those moves has a lead time. Some of them are 30 days. Some are nine months. None of them can happen in March of the following year.",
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
        html: "A manufacturing client we modeled last year was on track for $340K in federal liability. That projection landed in their inbox the first week of June. Over the next seven months we executed five sequenced moves: an entity restructure that shifted the comp profile, a cost-segregation study on a new facility purchase, accelerating depreciation on $1.2M of new equipment, an R&amp;D credit study, and a defined-benefit plan layered on top of the existing 401(k). Final liability: $182K.",
      },
      {
        type: "quote",
        text: "The savings weren't in any single move. They were in the lead time.",
      },
      { type: "h2", text: "What it doesn't look like" },
      {
        type: "p",
        html: 'Aggressive shelters. Offshore structures. The sort of "strategies" that look great in a marketing slide and terrible under audit. The CPAs we coordinate with are the ones our clients already have. Our job is to give them a position to file from, not to blow it up.',
      },
      { type: "h2", text: "The bottom line" },
      {
        type: "p",
        html: 'If your tax conversations only happen in spring, you\'re not doing tax planning. You\'re doing tax filing. Filing is hygiene. Planning needs <em class="serif">runway.</em> Six months of it.',
      },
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
        html: "Question four: does the reinvestment qualify for accelerated depreciation, an R&amp;D credit, or a Section 179 election? If yes, the after-tax return on the business side just got better. If not, the comparison is closer than it looks.",
      },
      { type: "h2", text: "What we see most often" },
      {
        type: "p",
        html: "Two patterns repeat. Operators with strong businesses take too little out, and they hit their forties and discover their entire net worth is illiquid. Operators with thinner businesses take too much out, and underinvest in the very thing that funds the lifestyle.",
      },
      {
        type: "p",
        html: "The framework is meant to surface where you sit, not to give you a number. The number is downstream of the conversation.",
      },
      { type: "h2", text: "One more thing" },
      {
        type: "p",
        html: 'Don\'t make this decision once a year. Make it every quarter, against a rolling 24-month forecast you trust. The math doesn\'t change much. <em class="serif">The inputs do.</em>',
      },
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
    body: [
      {
        type: "p",
        html: "We've sat on both sides of mid-market deal tables for fifteen years. The single most expensive mistake we see sellers make is preparing the wrong things for diligence.",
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
        ],
      },
      { type: "h2", text: "What buyers don't care about" },
      {
        type: "p",
        html: "Your origin story. Your team chemistry. Your culture deck. The things you'd talk about at a conference are not the things they'll pay for.",
      },
      {
        type: "p",
        html: "It sounds cynical. It's actually freeing. Once you accept that diligence is a financial exercise, you stop trying to win it with a narrative and start winning it with documentation.",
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
  },
];

export function findArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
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
