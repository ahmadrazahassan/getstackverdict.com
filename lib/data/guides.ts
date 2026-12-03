import type { Guide } from "@/lib/types";
import { images } from "./images";
import { expansionGuides } from "./guides-expansion";
import { financeGuides } from "./guides-finance";
import { sageGuides } from "./guides-sage";
import { trendGuides } from "./guides-trends";
import { usGuides } from "./guides-us";

const baseGuides: Guide[] = [
  {
    slug: "outgrowing-quickbooks",
    topic: "accounting",
    keywords: ["outgrowing quickbooks", "quickbooks alternative", "when to leave quickbooks", "mid-market accounting software"],
    relatedGuides: ["sage-vs-quickbooks", "quickbooks-to-sage-intacct-migration", "erp-vs-accounting-software"],
    title: "Outgrowing QuickBooks: 7 Signs It's Time to Move (and What to Move To)",
    metaTitle: "Outgrowing QuickBooks? 7 Signs It's Time to Move",
    dek: "How to tell when your small-business ledger has become the bottleneck, and how to plan a move to mid-market financials without disrupting the close.",
    category: "accounting-software",
    market: "ALL",
    image: images.ownerDesk,
    readMinutes: 9,
    published: "2026-11-28",
    updated: "2026-11-28",
    related: ["quickbooks-online", "sage-intacct", "netsuite", "dynamics-365-business-central"],
    body: `
QuickBooks Online is the right system for a huge number of businesses. The point of this guide isn't to talk you out of it. It's to help you recognize the specific moments when it starts costing more in staff time than a bigger system would cost in subscription and implementation fees.

## Sign 1: You've added a second legal entity

Every QuickBooks company is a separate subscription and a separate set of books. With two or three entities, someone is now exporting trial balances to Excel to build consolidated statements, and booking intercompany entries twice. This is the most common trigger we see.

## Sign 2: Your close takes more than two weeks

If the books aren't closed until the third week of the following month, leadership is making decisions on stale numbers. Mid-market systems shorten the close with automated intercompany entries, recurring journals, approvals and reconciliation tools.

## Sign 3: Reporting lives in spreadsheets

When every board pack starts with a data export, your chart of accounts is doing a job it wasn't designed for. Systems with dimensional reporting (Sage Intacct's dimensions, NetSuite's segments) let you slice by location, department, project or fund without restructuring accounts.

## Sign 4: You need approvals and audit trails

Auditors and lenders start asking about segregation of duties, approval workflows and the vendor's SOC 1 report. Small-business ledgers offer limited controls here.

## Sign 5: You bill subscriptions or multi-element contracts

Revenue recognition under ASC 606 is painful in spreadsheets. Mid-market systems automate revenue schedules and deferred revenue.

## Sign 6: You operate in the US and Canada

Running a Canadian subsidiary in a separate QuickBooks Canada file and translating it each month is slow. Multi-currency, multi-entity systems handle CAD and USD entities together.

## Sign 7: You're hitting user limits

QuickBooks Online Advanced allows 25 users. If more people need access, or you need granular permissions, that's a sign.

## Where to go next

| If your main problem is… | Shortlist |
|---|---|
| Multi-entity close and reporting | Sage Intacct |
| Inventory, orders and e-commerce | NetSuite, Acumatica |
| Microsoft-centric operations with published pricing | Business Central |
| Manufacturing | Acumatica, Business Central Premium, Sage X3 |

## Planning the move

1. **Pick your cutover date.** The start of a fiscal year or quarter is easiest.
2. **Simplify the chart of accounts.** Move reporting detail into dimensions.
3. **Decide what history to migrate.** Most companies bring opening balances, open AR/AP and 12–24 months of summarized history.
4. **Choose an implementation partner with references** in your industry and entity count.
5. **Run one parallel close** before switching off the old system.
`,
    faqs: [
      { q: "How long does it take to move off QuickBooks?", a: "Sage says Sage Intacct implementations typically take 3–6 months; broader ERP projects often take 3–9 months." },
      { q: "Can I keep QuickBooks for one entity?", a: "You can, but consolidation and intercompany entries stay manual. Most groups move all entities together." },
    ],
  },
  {
    slug: "gst-hst-qst-accounting-software-canada",
    topic: "tax",
    keywords: ["gst hst accounting software", "qst accounting software", "canadian sales tax software", "pst accounting software canada"],
    relatedGuides: ["sales-tax-economic-nexus-2026", "canada-payroll-2026-cpp-ei-changes", "sage-50-pricing"],
    title: "GST/HST, PST and QST: Choosing Canadian Accounting Software That Gets Sales Tax Right",
    metaTitle: "Canadian Sales Tax Software: GST/HST, PST & QST Guide",
    dek: "What Canadian small businesses should check before buying accounting software, from input tax credits to French-language requirements in Québec.",
    category: "accounting-software",
    market: "CA",
    image: images.standingDesk,
    readMinutes: 7,
    published: "2026-11-28",
    updated: "2026-11-28",
    related: ["quickbooks-online", "sage-accounting", "xero", "wave"],
    body: `
Canadian sales tax is one of the main reasons US-centric software disappoints Canadian businesses. Here's what to check.

## Know your tax mix

- **GST** (5%) applies across Canada.
- **HST** combines GST and provincial tax in Ontario and the Atlantic provinces.
- **PST** is charged separately in British Columbia, Saskatchewan and Manitoba.
- **QST** applies in Québec and is administered by Revenu Québec.

Your software should let you set tax codes per customer location, track **input tax credits** on purchases, and produce return-ready reports.

## Features to test in a trial

1. Create an invoice to a customer in another province and confirm the right tax applies.
2. Record a bill with recoverable tax and check the input tax credit report.
3. Run the GST/HST return report for a test period.
4. If you're in Québec, confirm QST reporting and a French interface.

## CAD billing

Some vendors bill Canadian customers in USD. A $50 USD plan can cost noticeably more in CAD after exchange and card fees. Confirm the billing currency.

## Payroll is usually separate

Accounting products rarely include Canadian payroll. Pair your ledger with a Canadian payroll provider that handles CRA remittances, T4s and ROEs.

## Our Canadian shortlist

QuickBooks Online Canada (best ecosystem), Sage Accounting (simple GST/HST bookkeeping), Xero (unlimited users and multi-currency) and Wave (free for microbusinesses).
`,
    faqs: [{ q: "Does Canadian accounting software file GST/HST returns?", a: "Most products prepare return-ready reports; some can file electronically. Check whether your product supports CRA filing directly." }],
  },
  {
    slug: "cross-border-payroll-us-canada",
    topic: "payroll",
    keywords: ["cross border payroll us canada", "pay canadian employees from us", "us canada payroll software"],
    relatedGuides: ["canada-payroll-2026-cpp-ei-changes", "multi-entity-accounting-consolidation"],
    title: "Paying Employees in the US and Canada: Your Payroll Options",
    dek: "Two providers, one platform, or an employer of record? How growing companies handle payroll on both sides of the border.",
    category: "payroll-software",
    market: "ALL",
    image: images.financeMeeting,
    readMinutes: 6,
    published: "2026-11-28",
    updated: "2026-11-28",
    related: ["rippling", "gusto", "wagepoint", "adp-run"],
    body: `
Hiring your first employee in the other country raises an immediate question: how will you pay them correctly?

## Option 1: Two specialist providers

Run US payroll in Gusto or OnPay, and Canadian payroll in Wagepoint. It's often the lowest-cost option, but it means two systems, two sets of reports and manual consolidation.

## Option 2: One cross-border platform

Platforms such as Rippling pay US and Canadian employees from one employee record, with each country's tax filings handled. You trade some cost for simpler administration.

## Option 3: Employer of record (EOR)

If you don't have a Canadian (or US) legal entity, an EOR employs the person on your behalf. It's fast but costs more per employee than running your own payroll.

## What Canadian payroll requires

CRA (and Revenu Québec) remittances for CPP/QPP, EI and income tax; T4 and RL-1 slips; Records of Employment; and provincial employment standards.

## What US payroll requires

Federal, state and local tax filings, W-2s and 1099s, and state new-hire reporting.
`,
    faqs: [{ q: "Can Gusto pay Canadian employees?", a: "No. Gusto runs US payroll only. Use a Canadian provider or a cross-border platform such as Rippling." }],
  },
];

/** Newest and Sage-focused guides first; the original buying guides follow. */
export const guides: Guide[] = [...sageGuides, ...usGuides, ...expansionGuides, ...trendGuides, ...financeGuides, ...baseGuides];
