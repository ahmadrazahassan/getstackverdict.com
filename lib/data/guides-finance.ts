import type { Guide } from "@/lib/types";
import { images } from "./images";

/*
 * Finance how-to guides. Product facts were checked on sage.com and in the Sage Intacct
 * release notes on 2026-11-29. Accounting concepts follow US GAAP (ASC 606, ASC 810,
 * ASC 830, ASU 2016-14, ASU 2018-08) with Canadian notes where standards differ.
 */

const D = "2026-11-29";

const SRC = {
  intacct: { label: "Sage Intacct overview and FAQ (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/" },
  intacctCore: { label: "Sage Intacct core financials (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/product-capabilities/core-financials/" },
  intacctExtended: { label: "Sage Intacct extended capabilities (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/product-capabilities/extended-capabilities/" },
  intacctGlobal: { label: "Sage Intacct global capabilities (multi-currency, ASC 830)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/product-capabilities/extended-capabilities/global-capabilities/" },
  intacctGp: { label: "Sage Intacct vs Microsoft Dynamics GP (features list)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/switch-to-sage/microsoft-dynamics-gp-alternative/" },
  intacctQb: { label: "Sage Intacct vs QuickBooks (GAAP, ASC 606, IFRS 15)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/switch-to-sage/quickbooks-alternative/" },
  intacctConstruction: { label: "Sage Intacct Construction (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/product-capabilities/extended-capabilities/construction/" },
  intacctR4: { label: "Sage Intacct 2026 Release 4 notes", url: "https://www.intacct.com/ia/docs/en_US/releasenotes/2026/2026_Release_4/2026-R4-home.htm" },
  intacctReleases: { label: "Sage Intacct release notes", url: "https://www.intacct.com/ia/docs/en_US/releasenotes/all-release-notes.htm" },
  cre: { label: "Sage 300 Construction and Real Estate (Sage US)", url: "https://www.sage.com/en-us/products/sage-300-construction-and-real-estate/" },
  s100c: { label: "Sage 100 Contractor (Sage US)", url: "https://www.sage.com/en-us/products/sage-100-contractor/" },
};

export const financeGuides: Guide[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "multi-entity-accounting-consolidation",
    title: "Multi-Entity Accounting: How to Consolidate Financials Without Spreadsheets",
    metaTitle: "Multi-Entity Accounting & Consolidation Software Guide",
    metaDescription: "How multi-entity accounting and financial consolidation work: intercompany entries, eliminations, currency translation and the software that automates them.",
    dek: "Two or more legal entities turn month-end into a spreadsheet project. This guide explains consolidation in plain English, from intercompany entries to currency translation, and how modern software automates it.",
    keywords: ["multi-entity accounting", "financial consolidation", "intercompany eliminations", "consolidation software", "multi-entity accounting software", "asc 830 currency translation"],
    topic: "accounting",
    category: "accounting-software",
    market: "ALL",
    image: images.financeMeeting,
    readMinutes: 12,
    published: D,
    updated: D,
    related: ["sage-intacct", "netsuite", "dynamics-365-business-central", "acumatica", "sage-300"],
    relatedGuides: ["month-end-close-checklist", "sage-intacct-pricing", "outgrowing-quickbooks"],
    keyTakeaways: [
      "Consolidation combines the books of a parent and its subsidiaries as if they were one company, removing transactions between them.",
      "Every intercompany sale, loan or charge must be booked on both sides and eliminated in consolidation.",
      "Entities with a different functional currency are translated, and the translation difference goes to a cumulative translation adjustment (CTA) in equity.",
      "Spreadsheet consolidation breaks as entities, currencies and intercompany volume grow.",
      "Software such as Sage Intacct automates intercompany entries, eliminations and multi-currency consolidation; Sage says customers consolidate hundreds of entities in minutes.",
    ],
    body: `
## What consolidation actually is

When a parent company controls one or more subsidiaries, US GAAP (ASC 810) requires **consolidated financial statements**: the group's results presented as if it were a single company. That means three things:

1. **Combine** the assets, liabilities, revenue and expenses of every entity.
2. **Eliminate** transactions and balances between entities (intercompany sales, loans, management fees, investments in subsidiaries).
3. **Present** any portion of a subsidiary the parent doesn't own as **noncontrolling interest**.

Canadian private companies using ASPE follow Section 1601; companies reporting under IFRS follow IFRS 10. The mechanics are similar.

## Common multi-entity structures

- **Operating company plus holding company** (common for owner-managed businesses).
- **One entity per location or region**, often for liability or tax reasons.
- **US parent with a Canadian subsidiary** (or the reverse).
- **Real estate or equipment entities** that lease to the operating company.
- **Nonprofits with affiliated foundations.**

## Intercompany transactions: book both sides

Every transaction between entities has two sides that must match:

| Transaction | Entity A records | Entity B records | In consolidation |
|---|---|---|---|
| Management fee | Revenue and a due-from | Expense and a due-to | Revenue, expense and both balances eliminated |
| Intercompany loan | Loan receivable | Loan payable | Both eliminated |
| Sale of goods | Sales and receivable | Inventory and payable | Sales, cost of sales and unrealized profit in inventory eliminated |
| Shared costs paid by one entity | Receivable from the other entity | Expense and payable | Balances eliminated; expense stays with the right entity |

If the two sides don't match, consolidation won't balance, which is the single most common cause of slow multi-entity closes.

## A worked consolidation example

A parent company charges its 80%-owned subsidiary a $10,000 management fee. Both entities book their side correctly:

| | Parent | Subsidiary | Eliminations | Consolidated |
|---|---|---|---|---|
| Revenue | $500,000 (incl. $10,000 fee) | $300,000 | ($10,000) | $790,000 |
| Expenses | $420,000 | $260,000 (incl. $10,000 fee) | ($10,000) | $670,000 |
| **Net income** | **$80,000** | **$40,000** | **$0** | **$120,000** |
| Due from subsidiary | $10,000 | | ($10,000) | $0 |
| Due to parent | | $10,000 | ($10,000) | $0 |

The fee disappears from consolidated revenue and expenses, and the intercompany balances net to zero. Because the parent owns 80%, **noncontrolling interest** takes 20% of the subsidiary's $40,000, or $8,000: consolidated net income of $120,000 is split $112,000 to the parent and $8,000 to noncontrolling interest.

## Align charts of accounts first

Consolidation is far easier when every entity uses the **same chart of accounts** and the same dimension values, with entity-specific differences handled by dimensions rather than separate accounts. If your entities use different charts today, align them before or during the move to a multi-entity system.

## Currency translation (US and Canada)

When an entity's **functional currency** differs from the reporting currency (for example, a Canadian subsidiary using CAD under a USD parent), its results are translated under ASC 830:

- **Assets and liabilities** at the period-end rate.
- **Revenue and expenses** at average rates (or transaction-date rates).
- **Equity** at historical rates.
- The difference goes to a **cumulative translation adjustment (CTA)** in other comprehensive income.

Separately, transactions in a currency other than an entity's functional currency create **realized and unrealized gains and losses** that run through the income statement.

## Why spreadsheet consolidation breaks

- **Manual intercompany matching** across entities and months.
- **Mapping drift** when each entity's chart of accounts evolves differently.
- **Version control:** which trial balance did we consolidate?
- **Currency rates** typed by hand.
- **No audit trail** for top-side adjustments.
- **Time:** every new entity adds hours to every close.

## What consolidation software automates

Using Sage Intacct as the reference (per Sage):

- **One system for every entity**, with a global view and drill-down into any entity in real time.
- **Automated intercompany eliminations** and inter-entity transactions across multiple base currencies.
- **Multi-currency** in more than **200 currencies**, with automated conversion, revaluation and unrealized gain/loss.
- **ASC 830 (FAS 52) compliant consolidation** that creates CTAs automatically.
- **Multi-book reporting** for tax and statutory requirements.
- **Continuous consolidation** and dimensional reporting across entities, locations and departments.

Sage says customers "consolidate hundreds of entities across currencies and geographies in minutes, not days." Other systems with strong multi-entity support include NetSuite (OneWorld), Business Central and Acumatica; for multi-currency ERP, Sage 300 is popular with cross-border companies.

## A monthly consolidation workflow

1. **Cut off intercompany** activity by an agreed day.
2. **Reconcile intercompany balances** pair by pair; resolve differences before closing entities.
3. **Close each entity** (bank, AR, AP, accruals, payroll).
4. **Revalue** foreign-currency balances.
5. **Run consolidation** with eliminations and translation.
6. **Review** consolidated statements and the CTA movement.
7. **Report** by entity, region and dimension.

## When it's time for software

If you have **three or more entities**, any **foreign-currency** subsidiary, or more than a handful of intercompany transactions a month, spreadsheet consolidation is costing you more than software would. Start with our [Sage Intacct review](/reviews/sage-intacct) and [pricing guide](/guides/sage-intacct-pricing), and compare [NetSuite vs Sage Intacct](/compare/netsuite-vs-sage-intacct).
`,
    faqs: [
      { q: "What is multi-entity accounting?", a: "Accounting for a group of legally separate companies (or funds) that are managed together, including intercompany transactions, eliminations and consolidated reporting." },
      { q: "What are intercompany eliminations?", a: "Entries that remove transactions and balances between group entities, such as intercompany sales, loans and fees, so consolidated statements show only dealings with outside parties." },
      { q: "How does consolidation handle a Canadian subsidiary of a US parent?", a: "If the subsidiary's functional currency is CAD, its results are translated into USD under ASC 830: balance sheet at period-end rates, income statement at average rates, with the difference recorded as a cumulative translation adjustment." },
      { q: "Can QuickBooks consolidate multiple companies?", a: "Each QuickBooks company is a separate file, so consolidation typically happens in spreadsheets or a separate tool. Multi-entity systems such as Sage Intacct consolidate within one system." },
      { q: "How fast can Sage Intacct consolidate?", a: "Sage says customers consolidate hundreds of entities across currencies and geographies in minutes, with automated eliminations." },
    ],
    sources: [SRC.intacct, SRC.intacctGlobal, SRC.intacctGp, SRC.intacctExtended],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "month-end-close-checklist",
    title: "The Month-End Close Checklist: How Finance Teams Close the Books in 5 Days",
    metaTitle: "Month-End Close Checklist: Close the Books in 5 Days",
    metaDescription: "A day-by-day month-end close checklist: pre-close, reconciliations, accruals, intercompany, review and reporting, plus automation that saves days.",
    dek: "A fast close isn't about working late. It's a repeatable calendar, clean reconciliations and automation in the right places. Here's a day-by-day checklist you can adopt this month.",
    keywords: ["month end close checklist", "month end close process", "how to close the books faster", "financial close automation", "close management software"],
    topic: "accounting",
    category: "accounting-software",
    market: "ALL",
    image: images.paperLaptop,
    readMinutes: 11,
    published: D,
    updated: D,
    related: ["sage-intacct", "netsuite", "quickbooks-online", "sage-50"],
    relatedGuides: ["ai-agents-in-accounting", "multi-entity-accounting-consolidation", "sage-intacct-implementation-guide"],
    keyTakeaways: [
      "A five-day close is realistic for most mid-sized companies once pre-close work moves before period end.",
      "Reconciliations, accruals and intercompany cause most delays; schedule them, assign owners and use templates.",
      "Measure days to close, post-close adjustments and late reconciliations every month.",
      "Automation helps most with bank and AP matching, recurring entries, allocations and close tracking.",
      "Sage cites customers who cut close times from 10 days to 3 and from 31 days to 5 with Sage Intacct (results vary).",
    ],
    body: `
## What "a fast close" really means

The goal isn't speed for its own sake. It's **reliable numbers early enough to act on**. A five-business-day close is a realistic target for most growing companies; multi-entity groups often start at two to three weeks.

Sage publishes examples of customers that shortened their close with Sage Intacct: Acquia from **10 days to 3**, Aderant from **12 days to 3.5** and GoGuardian from a **31-day close to 5**. Results vary, but they show what a disciplined process plus automation can do.

## Before period end: the pre-close (days −5 to 0)

Most close time is lost on work that could have been done earlier.

- [ ] Send the **close calendar** with owners and deadlines.
- [ ] Remind teams of **cutoffs** for purchase orders, expense reports, timesheets and invoices.
- [ ] **Reconcile bank accounts** through the latest statement date.
- [ ] Clear **AP and AR exceptions** (unmatched bills, unapplied cash).
- [ ] Prepare **recurring entries** (rent, depreciation, prepaid amortization).
- [ ] Agree **intercompany balances** with each counterpart entity.
- [ ] Review **open purchase orders** for goods received but not billed.

## Day 1: cut off and capture

- [ ] Lock the prior period for everyone except the close team.
- [ ] Post final **AP**, **AR** and **cash** transactions.
- [ ] Import **payroll** journals.
- [ ] Post **recurring entries** and **depreciation**.

## Day 2: reconcile

- [ ] Final **bank and credit card reconciliations**.
- [ ] **AR** and **AP** subledger to GL tie-outs.
- [ ] **Inventory** reconciliation (if applicable).
- [ ] **Prepaids**, **fixed assets** and **accrued liabilities** schedules.
- [ ] **Intercompany** reconciliations; resolve every difference.

## Day 3: accrue and adjust

- [ ] **Accrued expenses** (received but not billed, utilities, professional fees).
- [ ] **Accrued payroll**, bonuses and vacation.
- [ ] **Revenue recognition** and deferred revenue schedules.
- [ ] **Allocations** (shared services, overhead).
- [ ] **Foreign-currency revaluation**.

## Day 4: review and consolidate

- [ ] **Flux analysis**: compare to prior month, prior year and budget; explain material variances.
- [ ] **Consolidate** entities with eliminations and translation.
- [ ] Controller **review** of journal entries above a threshold.
- [ ] Post final **adjustments**.

## Day 5: report

- [ ] Produce **financial statements** and the management pack.
- [ ] Update **KPI dashboards**.
- [ ] Hold a 30-minute **close retrospective**: what was late and why?

## Who owns what: a simple close RACI

| Task | Responsible | Accountable | Consulted |
|---|---|---|---|
| Bank and card reconciliations | Staff accountant | Controller | Treasury |
| AP cutoff and accruals | AP lead | Controller | Department heads |
| Revenue and deferred revenue | Revenue accountant | Controller | Sales operations |
| Payroll and bonus accruals | Payroll lead | Controller | HR |
| Intercompany and consolidation | Senior accountant | Controller | Entity leads |
| Flux review and reporting | Controller | CFO | FP&A |

Write it down once. Most close delays come from tasks that everyone assumed someone else owned.

## The metrics to track every month

| Metric | Target |
|---|---|
| Business days to close | Down month over month until stable |
| Reconciliations completed on time | 100% |
| Post-close adjustments | As close to zero as possible |
| Journal entries rejected in review | Trending down |
| Intercompany differences at day 3 | Zero |

## Where automation helps most

1. **Bank feeds and matching**: rules match most transactions automatically.
2. **AP automation**: capture, PO matching and coding. Sage Intacct's **AP Automation agent** reads bills, matches POs, codes account and department and flags duplicates.
3. **Recurring entries and allocations**: set once, post every month. Intacct's allocations module automates them.
4. **Intercompany**: automated due-to and due-from entries and eliminations.
5. **Close tracking**: a task list with owners and status. Intacct's **Close agent** tracks close tasks, flags issues and bottlenecks, and guides the team through month-end.
6. **Review**: Intacct's **Financial Assurance agent** scans every journal entry as it posts for anomalies, duplicates and unusual transactions.
7. **Excel reporting**: refreshable reports on live data; Sage's Connected Reporting for Excel was in early adoption in 2026 Release 4.

Read [AI agents in accounting](/guides/ai-agents-in-accounting) for how to evaluate these tools.

## Common reasons a close runs late

- Late inputs from outside finance (expenses, timesheets, receiving).
- Intercompany balances that don't agree.
- Manual reconciliations in spreadsheets.
- Too many top-side adjustments.
- One person who knows how everything works.

## Next steps

Adopt the calendar above for two months before buying anything. If you're still above two weeks with clean processes, the bottleneck is usually the system, especially with multiple entities. Start with our [Sage Intacct review](/reviews/sage-intacct) and [multi-entity consolidation guide](/guides/multi-entity-accounting-consolidation).
`,
    faqs: [
      { q: "How long should a month-end close take?", a: "Five business days is a realistic target for most growing companies. Multi-entity groups often start at two to three weeks and shorten it with process changes and automation." },
      { q: "What are the steps in the month-end close?", a: "Pre-close preparation, cutoff and capture, reconciliations, accruals and adjustments, review and consolidation, then reporting and a short retrospective." },
      { q: "What slows down the close the most?", a: "Late inputs from other departments, intercompany differences, manual reconciliations and heavy top-side adjustments." },
      { q: "Can software really shorten the close?", a: "Yes, when the process is sound. Sage cites Sage Intacct customers that cut their close from 10 days to 3 and from 31 days to 5; results vary by organization." },
      { q: "What is a flux analysis?", a: "A comparison of account balances against the prior period, prior year or budget, with explanations for material variances." },
    ],
    sources: [SRC.intacct, SRC.intacctCore, SRC.intacctExtended, SRC.intacctR4],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "nonprofit-accounting-software-guide",
    title: "Nonprofit Accounting Software Guide 2026: Fund Accounting, Grants and Audit-Ready Reporting",
    metaTitle: "Nonprofit Accounting Software 2026: Funds, Grants & Audits",
    metaDescription: "Choose nonprofit accounting software: fund accounting, donor restrictions, ASU 2018-08 grants, functional expenses, Form 990 and T3010 reporting.",
    dek: "Nonprofits need to show where every restricted dollar went. This guide explains the accounting requirements in plain English and how to choose software that makes them routine.",
    keywords: ["nonprofit accounting software", "fund accounting software", "grant accounting", "asu 2018-08", "nonprofit financial reporting", "sage intacct nonprofit"],
    topic: "industry",
    category: "nonprofit-accounting-software",
    market: "ALL",
    image: images.volunteers,
    readMinutes: 11,
    published: D,
    updated: D,
    related: ["sage-intacct", "blackbaud-financial-edge-nxt", "quickbooks-online"],
    relatedGuides: ["sage-intacct-for-nonprofits", "multi-entity-accounting-consolidation", "sage-intacct-pricing"],
    keyTakeaways: [
      "US nonprofits report net assets with and without donor restrictions and must analyze expenses by both function and nature (ASU 2016-14).",
      "ASU 2018-08 clarifies whether a grant is a contribution or an exchange, and whether a contribution is conditional.",
      "Fund accounting in modern software works through dimensions (fund, grant, program) rather than separate ledgers.",
      "Sage Intacct adds grant tracking and billing, nonprofit revenue recognition, a digital board book and fundraising powered by DonorPerfect; Sage cites a #1 G2 customer-satisfaction ranking for nonprofit accounting.",
      "Small nonprofits can start with a general ledger and classes; outgrow it when grants, programs and audits multiply.",
    ],
    body: `
## What makes nonprofit accounting different

A nonprofit's books answer a question for-profit books don't: **was every restricted dollar spent the way the donor or grantor required?** That shapes three requirements.

**1. Net asset classes.** US nonprofits present net assets **with donor restrictions** and **without donor restrictions** (ASU 2016-14), and release restrictions as conditions are met.

**2. Functional expenses.** Nonprofits must analyze expenses by **function** (program, management and general, fundraising) and by **nature** (salaries, rent, supplies), in one place in the financial statements.

**3. Grant accounting.** ASU 2018-08 clarifies whether a grant is a **contribution** (nonreciprocal) or an **exchange transaction**, and whether a contribution is **conditional**: it has a barrier the recipient must overcome **and** a right of return or release. Conditional contributions aren't recognized until the conditions are met.

**In Canada,** registered charities file the **T3010** information return with the CRA, and many follow ASNPO (Part III of the CPA Canada Handbook).

## Fund accounting, the modern way

Old fund-accounting systems kept a separate ledger per fund. Modern systems use **dimensions**: every transaction is tagged with **fund**, **grant**, **program** and **department**, so one ledger produces:

- Statements of financial position and activities by restriction.
- Grant budget-versus-actual reports for each funder.
- Program profitability and cost per outcome.
- The statement of functional expenses.

## Worked example: a conditional grant

A foundation promises **$100,000**, payable dollar-for-dollar as the nonprofit raises matching gifts from other donors, with any unmatched amount released back to the foundation. The matching requirement is a **barrier**, and the release of unmatched funds is a **right of release**, so under ASU 2018-08 this is a **conditional contribution**. If the nonprofit raises $40,000 of matching gifts by year-end, it recognizes **$40,000** of contribution revenue from the foundation (with donor restrictions if the money is restricted to a purpose) and discloses the remaining $60,000 as a conditional promise.

## Example: allocating shared costs to functions

Rent of $120,000 a year, allocated by square footage:

| Function | Share of space | Allocated rent |
|---|---|---|
| Program services | 70% | $84,000 |
| Management and general | 20% | $24,000 |
| Fundraising | 10% | $12,000 |

Software with **allocation rules** posts this automatically each month, so the statement of functional expenses is ready without spreadsheet work.

## Choosing between the main options

| If you… | Consider |
|---|---|
| Have many grants, programs or affiliated entities and want dimensional reporting | Sage Intacct |
| Already run Blackbaud fundraising and want one vendor | Blackbaud Financial Edge NXT |
| Are small, with few restrictions and a part-time bookkeeper | QuickBooks Online with classes |

## Requirements checklist for nonprofit accounting software

| Requirement | Why it matters |
|---|---|
| Dimensions for fund, grant and program | One ledger, any report |
| Net asset release automation | Restrictions released correctly and on time |
| Grant tracking and billing | Reimbursement requests and grantor reporting |
| Allocations | Shared costs spread across programs and grants |
| Functional expense reporting | Required statement, done without spreadsheets |
| Budget vs actual by grant | Funder reports and board oversight |
| Multi-entity | Affiliated foundations and chapters |
| Approval workflows and audit trail | Clean audits, including Uniform Guidance single audits for federal funds |
| Donor CRM integration | Gifts recorded once, reconciled automatically |
| Board reporting | Timely, readable packs for trustees |

## Sage Intacct for nonprofits

Sage lists these nonprofit capabilities for Intacct:

- **Grant tracking and billing** to improve delivery, reimbursement, reporting and audit of grant awards.
- **Nonprofit revenue recognition** to streamline ASU 2018-08 and ASC 606 compliance.
- A **nonprofit digital board book** for real-time insight into mission impact.
- **Sage Intacct Fundraising powered by DonorPerfect** for donor management.
- **Sage Intacct Lending Management** for organizations running lending programs.
- **Sage Intacct + FACTS for education** for K-12 private, faith-based and charter schools.
- The **Sage NFP Benchmarking Agent** (2026 R4, US) for benchmarking against peer organizations.

Sage cites G2 rankings that put Intacct **#1 in customer satisfaction for nonprofit accounting software**. Read our [Sage Intacct review](/reviews/sage-intacct).

## Other options

- **[Blackbaud Financial Edge NXT](/reviews/blackbaud-financial-edge-nxt):** a long-standing nonprofit fund-accounting system, often chosen by organizations already using Blackbaud's fundraising tools.
- **[QuickBooks Online](/reviews/quickbooks-online):** workable for small nonprofits using classes for programs and a disciplined chart of accounts; it gets harder as grants and restrictions multiply.

## When to move up from a small-business ledger

- You manage **more than a handful of restricted grants**.
- **Functional expense** statements take days of spreadsheet work.
- You run **affiliated entities** (a foundation, chapters).
- Your auditor flags **restriction releases** or **allocations**.
- You receive **federal funds** and face single-audit requirements.

## Implementation tips for nonprofits

1. Design **fund, grant and program dimensions** around your funder reports.
2. Build **allocation rules** for shared costs before go-live.
3. Integrate your **donor CRM** so gifts aren't keyed twice.
4. Train **program managers** on budget-versus-actual reports.
5. Run a **year-end restriction review** with your auditor before the first audit on the new system.
`,
    faqs: [
      { q: "What is fund accounting?", a: "Fund accounting tracks resources by their purpose or restriction (fund, grant or program) so a nonprofit can show that restricted money was spent as required. Modern systems do it with dimensions in one ledger." },
      { q: "What does ASU 2018-08 change?", a: "It clarifies whether grants are contributions or exchange transactions and whether contributions are conditional (with a barrier plus a right of return or release), which affects when revenue is recognized." },
      { q: "Is Sage Intacct good for nonprofits?", a: "Sage lists grant tracking and billing, nonprofit revenue recognition, a digital board book and fundraising powered by DonorPerfect, and cites a #1 G2 customer-satisfaction ranking for nonprofit accounting software." },
      { q: "Can a small nonprofit use QuickBooks?", a: "Yes, with classes for programs and a disciplined chart of accounts. Organizations with many restricted grants, affiliated entities or federal funding usually outgrow it." },
      { q: "What do Canadian charities need from accounting software?", a: "Restriction tracking, functional reporting and data for the CRA T3010 information return, often under ASNPO." },
    ],
    sources: [SRC.intacctExtended, SRC.intacct, SRC.intacctR4],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "construction-wip-report-guide",
    title: "Construction WIP Reports Explained: Over/Under Billing, Retainage and the Software That Automates Them",
    metaTitle: "Construction WIP Report: Over/Under Billing Explained",
    metaDescription: "How a construction WIP schedule works: percentage of completion, over and under billing with a worked example, retainage, holdbacks and software.",
    dek: "Your surety, your lender and your own project managers all read the WIP schedule. Here's how it works, with a worked example, and how modern construction accounting software automates it.",
    keywords: ["construction wip report", "over under billing", "work in progress schedule construction", "construction retainage accounting", "percentage of completion", "construction accounting software"],
    topic: "industry",
    category: "construction-accounting-software",
    market: "ALL",
    image: images.constructionTablet,
    readMinutes: 11,
    published: D,
    updated: D,
    related: ["sage-intacct-construction", "sage-300-cre", "sage-100-contractor", "foundation-software"],
    relatedGuides: ["job-costing-software", "construction-accounting-software-pricing", "month-end-close-checklist"],
    keyTakeaways: [
      "The WIP schedule compares what you've billed on each job with the revenue you've actually earned based on progress.",
      "Percentage complete (cost-to-cost) = costs to date ÷ estimated total costs; earned revenue = contract value × percentage complete.",
      "Billed more than earned is overbilling (a liability); earned more than billed is underbilling (an asset).",
      "Retainage (often 5–10%) and Canadian holdbacks (commonly 10%) must be tracked separately from regular receivables and payables.",
      "Sage Intacct Construction automatically creates over- and under-billing GL entries, runs WIP by sub-job and, since 2026 R4, includes commitments.",
    ],
    body: `
## Why the WIP schedule matters

Contractors recognize revenue **over time** as work progresses (under ASC 606 for most long-term contracts). The **work-in-progress (WIP) schedule** shows, job by job, whether billings are ahead of or behind the work actually done. Sureties use it to set bonding capacity, lenders use it for covenants, and good contractors use it to spot fading margins early.

## The four numbers behind every WIP line

1. **Contract value** (including approved change orders)
2. **Estimated total cost** (current estimate at completion)
3. **Costs to date**
4. **Billings to date**

From those:

- **Percentage complete** = costs to date ÷ estimated total cost (the cost-to-cost method)
- **Earned revenue** = contract value × percentage complete
- **Over/under billing** = billings to date − earned revenue

## A worked example

| Item | Job A | Job B |
|---|---|---|
| Contract value | $1,000,000 | $500,000 |
| Estimated total cost | $800,000 | $420,000 |
| Costs to date | $400,000 | $315,000 |
| **Percentage complete** | **50%** | **75%** |
| **Earned revenue** | **$500,000** | **$375,000** |
| Billings to date | $560,000 | $330,000 |
| **Over/(under) billing** | **$60,000 overbilled** | **$45,000 underbilled** |

- **Job A** has billed $60,000 more than it has earned. That's a **liability** ("billings in excess of costs and estimated earnings"): you owe work for cash already billed. Healthy in moderation, dangerous if it hides cost overruns.
- **Job B** has earned $45,000 more than it has billed. That's an **asset** ("costs and estimated earnings in excess of billings"). Persistent underbilling often means billing is lagging, or that costs are running over the estimate.

## Gross profit fade and gain

Re-estimate total cost every month. If Job A's estimated cost rises from $800,000 to $850,000, its estimated gross profit falls from $200,000 to $150,000: a **fade**. Recognizing fades early is the main reason sureties scrutinize the WIP.

## Retainage and holdbacks

**Retainage** is the portion of each progress billing the owner holds back until completion (often 5–10% in the US). Track it separately:

- **Retainage receivable** from owners.
- **Retainage payable** to subcontractors.
- Release it by contract when the conditions are met.

In **Canada**, provincial lien and prompt-payment legislation requires **holdbacks** (commonly **10%**, for example under Ontario's Construction Act). Confirm the rules in each province where you work, and how GST/HST applies to holdback releases.

## Booking the over/under billing entry

If revenue is recorded as you bill, the WIP adjustment brings revenue back to the earned amount each month:

- **Job A (overbilled $60,000):** debit contract revenue $60,000; credit billings in excess of costs and estimated earnings $60,000.
- **Job B (underbilled $45,000):** debit costs and estimated earnings in excess of billings $45,000; credit contract revenue $45,000.

Many contractors reverse these entries at the start of the next month and recalculate. Systems that automate WIP, such as Sage Intacct Construction, create the entries for you.

## How sureties and lenders read your WIP

- **Trends, not single months.** Repeated fades on the same project managers or job types are a red flag.
- **Net over/under billing.** Moderate net overbilling is normal; large net underbilling can signal billing problems or hidden overruns.
- **Backlog quality.** Remaining contract value and margin on work not yet performed.
- **Tie-out.** The WIP should reconcile to the general ledger and financial statements.

## WIP mistakes that cost contractors

- Estimates to complete that aren't updated monthly.
- Change orders included before they're approved.
- Committed costs (issued POs and subcontracts) ignored in cost-to-complete.
- WIP built in spreadsheets that don't tie to the GL.
- Over/under billing calculated but never booked.

## How software automates WIP

**[Sage Intacct Construction](/reviews/sage-intacct-construction)** (per Sage):

- Automatically creates and manages **over- and under-billing GL transactions**.
- Automates the WIP statement, removing the need to combine numbers in separate spreadsheets.
- Runs WIP **by sub-job** and keeps **historical WIP** by job.
- Since **2026 R4**, shows **commitment amounts** in WIP and lets you work with project costs at your preferred level of detail.
- Bills **fixed-price, time-and-materials and cost-plus** contracts, with **AIA billing** and retainage (released across all invoice lines since 2026 R2).
- Tracks **actual and committed costs** in real time across projects and entities, and integrates with **Procore**, **Autodesk** and **Timberscan**.

**[Sage 300 CRE](/reviews/sage-300-cre)** offers more than 1,400 prebuilt report formats for established contractors, and **[Sage 100 Contractor](/reviews/sage-100-contractor)** handles job cost, certified payroll, AIA billing and lien waivers for smaller firms. **[Foundation Software](/reviews/foundation-software)** is another option focused on contractors.

## A monthly WIP routine

1. Close job costs (AP, payroll, equipment) for the month.
2. Update **estimates to complete** with project managers.
3. Include **approved** change orders only.
4. Run the WIP schedule and review every job with significant over/under billing or fade.
5. Book the **over/under billing entry** (or let your software do it).
6. Share the WIP with your surety and lender on schedule.
`,
    faqs: [
      { q: "What is overbilling in construction?", a: "Overbilling is when billings to date exceed revenue earned based on percentage complete. It's recorded as a liability called billings in excess of costs and estimated earnings." },
      { q: "What is underbilling in construction?", a: "Underbilling is when revenue earned exceeds billings to date. It's recorded as an asset called costs and estimated earnings in excess of billings." },
      { q: "How do you calculate percentage of completion?", a: "Under the cost-to-cost method, divide costs to date by the current estimated total cost. Multiply the result by the contract value to get earned revenue." },
      { q: "What is retainage?", a: "Retainage is a portion of each progress payment (often 5–10% in the US) withheld until the work is complete. In Canada, provincial holdbacks (commonly 10%) serve a similar purpose." },
      { q: "Can software book over/under billing automatically?", a: "Yes. Sage says Sage Intacct Construction automatically creates and manages over- and under-billing GL transactions and automates the WIP statement." },
    ],
    sources: [SRC.intacctConstruction, SRC.intacctR4, SRC.cre, SRC.s100c],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "asc-606-saas-revenue-recognition",
    title: "ASC 606 for SaaS Companies: A Practical Guide to Revenue Recognition (with Examples)",
    metaTitle: "ASC 606 for SaaS: Revenue Recognition Guide & Software",
    metaDescription: "ASC 606 for SaaS in plain English: the five steps, subscriptions, setup fees, usage pricing, bundles, deferred revenue and commissions.",
    dek: "Subscription revenue looks simple until you add setup fees, usage pricing, discounts and mid-term upgrades. Here's how ASC 606 applies to SaaS, with worked examples, and when spreadsheets stop being enough.",
    keywords: ["asc 606 saas", "saas revenue recognition", "asc 606 five steps", "deferred revenue saas", "revenue recognition software", "ifrs 15 saas"],
    topic: "accounting",
    category: "accounting-software",
    market: "ALL",
    image: images.saasTeam,
    readMinutes: 12,
    published: D,
    updated: D,
    related: ["sage-intacct", "netsuite", "quickbooks-online"],
    relatedGuides: ["month-end-close-checklist", "sage-intacct-pricing", "multi-entity-accounting-consolidation"],
    keyTakeaways: [
      "ASC 606 recognizes revenue when (or as) you transfer promised goods or services, in five steps from contract to recognition.",
      "SaaS subscriptions are usually recognized ratably over the service period; deferred revenue is billed but unearned.",
      "Setup and onboarding fees that aren't a distinct service are recognized over the period the related service is provided, not up front.",
      "Bundled deals need the price allocated to each performance obligation based on standalone selling prices.",
      "Sage says Intacct has built-in support for GAAP, ASC 606 and IFRS 15, with contract and subscription billing for 500+ billing scenarios.",
    ],
    body: `
## The five steps of ASC 606

ASC 606 (and its international twin, IFRS 15) uses one model for all revenue:

1. **Identify the contract** with the customer.
2. **Identify the performance obligations**: the distinct goods or services you promised.
3. **Determine the transaction price**, including variable consideration such as usage fees and discounts.
4. **Allocate the transaction price** to each performance obligation based on relative **standalone selling prices (SSP)**.
5. **Recognize revenue** when, or as, each obligation is satisfied.

**In Canada,** publicly accountable enterprises use **IFRS 15**; private enterprises using ASPE follow **Section 3400**, which is less prescriptive but leads to similar results for most SaaS contracts.

## How it applies to common SaaS arrangements

### Subscriptions

Access to hosted software is usually a **stand-ready** obligation satisfied evenly over time, so revenue is recognized **ratably**. Invoice $12,000 annually in advance and you recognize $1,000 a month; the unearned balance sits in **deferred revenue**.

### Setup, onboarding and implementation fees

Ask whether the service is **distinct**: could the customer benefit from it on its own or with readily available resources?

- **Not distinct** (most account setup and basic onboarding): combine it with the subscription and recognize it over the period the related service is provided. That's often the contract term, and sometimes longer if the fee gives the customer a material right to renew without paying it again.
- **Distinct** (for example, substantial implementation a third party could also perform): treat it as a separate obligation and recognize it as the work is done.

**Example:** a one-year contract with a $12,000 subscription and a $3,000 setup fee that isn't distinct. Total transaction price is $15,000, recognized at $1,250 a month over 12 months (assuming no material right extends it).

### Usage-based and tiered pricing

Usage fees are **variable consideration**. For many SaaS contracts, usage revenue is recognized in the period the usage occurs. Tiered and volume pricing need care when discounts depend on future volumes.

### Multi-element deals

When a contract bundles subscription, implementation and training, allocate the total price using **SSP**. A discount spread across everything isn't necessarily allocated evenly.

### Upgrades, downgrades and renewals

**Contract modifications** are accounted for either as a separate contract (if they add distinct services at their standalone price) or as a change to the existing one. Mid-term upgrades are where spreadsheet models break most often.

## Worked example: allocating a bundled deal

A customer signs a one-year contract for **$28,000** that includes:

| Performance obligation | Standalone selling price | Share of SSP | Allocated price | When recognized |
|---|---|---|---|---|
| Subscription (12 months) | $24,000 | 75% | $21,000 | $1,750 a month over 12 months |
| Implementation (distinct) | $6,000 | 18.75% | $5,250 | As the work is performed |
| Training | $2,000 | 6.25% | $1,750 | When delivered |
| **Total** | **$32,000** | **100%** | **$28,000** | |

The $4,000 discount is spread across all three obligations in proportion to their standalone selling prices, unless you have evidence it belongs to only one of them.

## Example journal entries for an annual subscription

Billing $12,000 annually in advance:

- **On invoicing:** debit accounts receivable $12,000; credit deferred revenue $12,000.
- **Each month:** debit deferred revenue $1,000; credit subscription revenue $1,000.

If you bill monthly in arrears instead, there's no deferred revenue, and any earned-but-unbilled amount is a contract asset.

## The balance sheet side

- **Deferred revenue (contract liability):** billed or collected, not yet earned.
- **Contract asset / unbilled receivable:** earned, not yet billable.
- **Capitalized commissions (ASC 340-40):** incremental costs of obtaining a contract, such as sales commissions, are generally capitalized and amortized over the period of benefit (with a practical expedient for periods of one year or less).

## SaaS metrics vs GAAP revenue

**ARR and MRR** are operating metrics, not GAAP revenue. Boards want both, so your system should report recognized revenue, deferred revenue and recurring-revenue metrics from the same contract data.

## When spreadsheets stop working

- Hundreds of contracts with different start dates.
- Mid-term upgrades and co-terming.
- Usage billing and tiered pricing.
- Multi-element deals needing SSP allocation.
- Multiple entities or currencies.
- Audit or due diligence on the horizon.

## Software that automates ASC 606

**[Sage Intacct](/reviews/sage-intacct)** (per Sage):

- Built-in support for **GAAP, ASC 606 and IFRS 15**.
- **Contract and subscription billing** that Sage says covers **500+ subscription billing scenarios**.
- **Revenue recognition** with automated, compliant revenue schedules.
- **SaaS Intelligence** for real-time SaaS metrics.
- **2026 R4:** variable-quantity and tiered billing for billing groups, for usage-based pricing.

**[NetSuite](/reviews/netsuite)** offers advanced revenue management in its suite. **[QuickBooks Online](/reviews/quickbooks-online)** handles simple deferred revenue but usually needs add-ons or spreadsheets once contracts get complex.

## An ASC 606 checklist for SaaS finance teams

1. Write down your **performance obligations** and how you determine SSP.
2. Decide how you treat **setup fees** and document the reasoning.
3. Build **contract templates** that map cleanly to billing and revenue schedules.
4. Reconcile **deferred revenue** to the contract list every month.
5. Capitalize and amortize **commissions**.
6. Report **ARR/MRR** alongside GAAP revenue, and reconcile the two.

See the [month-end close checklist](/guides/month-end-close-checklist) for where revenue fits in your close.
`,
    faqs: [
      { q: "How is SaaS revenue recognized under ASC 606?", a: "Subscription access is usually a stand-ready obligation recognized ratably over the service period. Amounts billed in advance sit in deferred revenue until earned." },
      { q: "How should SaaS setup fees be recognized?", a: "If the setup service isn't distinct from the subscription, it's combined with the subscription and recognized over the period the related service is provided, which is sometimes longer than the contract if it creates a material right." },
      { q: "What are the five steps of ASC 606?", a: "Identify the contract, identify performance obligations, determine the transaction price, allocate it to each obligation, and recognize revenue when or as each obligation is satisfied." },
      { q: "Is ARR the same as revenue?", a: "No. ARR and MRR are operating metrics. GAAP revenue follows ASC 606 and can differ because of timing, discounts, usage and non-recurring fees." },
      { q: "Does Sage Intacct support ASC 606?", a: "Sage says Intacct has built-in support for GAAP, ASC 606 and IFRS 15, with contract and subscription billing for 500+ billing scenarios and automated revenue recognition." },
    ],
    sources: [SRC.intacctQb, SRC.intacctExtended, SRC.intacctR4, SRC.intacct],
  },
];
