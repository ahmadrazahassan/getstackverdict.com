import type { Guide } from "@/lib/types";
import { images } from "./images";

/*
 * US-focused, search-led guides (topics chosen from Semrush US volume data, December 2026).
 * Tax figures were checked against IRS primary sources on 2026-12-02. Prices come from the product
 * records in lib/data/products-*.ts and carry the date they were checked. Example numbers are labeled as examples.
 */

const D = "2026-12-02";

const SRC = {
  irsIrb: { label: "IRS: Internal Revenue Bulletin 2025-45, Rev. Proc. 2025-32 (2026 inflation adjustments, section 448 gross receipts test)", url: "https://www.irs.gov/irb/2025-45_IRB" },
  irsP538: { label: "IRS Publication 538: Accounting Periods and Methods", url: "https://www.irs.gov/publications/p538" },
  irs1099: { label: "IRS: Instructions for Forms 1099-MISC and 1099-NEC (Rev. December 2026)", url: "https://www.irs.gov/instructions/i1099mec" },
  irsRequired: { label: "IRS: Am I required to file a Form 1099 or other information return?", url: "https://www.irs.gov/businesses/small-businesses-self-employed/am-i-required-to-file-a-form-1099-or-other-information-return" },
  irsW9: { label: "IRS: About Form W-9, Request for Taxpayer Identification Number and Certification", url: "https://www.irs.gov/forms-pubs/about-form-w-9" },
  intacct: { label: "Sage Intacct overview (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/" },
  intacctOps: { label: "Distribution and Manufacturing Operations for Sage Intacct (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/product-capabilities/extended-capabilities/sage-distribution-and-manufacturing-operations/" },
  x3: { label: "Sage X3 overview (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/sage-x3/" },
  s100: { label: "Sage 100 overview (Sage US)", url: "https://www.sage.com/en-us/products/sage-100/" },
  bc: { label: "Microsoft Dynamics 365 Business Central pricing", url: "https://www.microsoft.com/en-us/dynamics-365/products/business-central/pricing" },
  acumatica: { label: "Acumatica pricing", url: "https://www.acumatica.com/acumatica-pricing/" },
  netsuite: { label: "Oracle NetSuite pricing", url: "https://www.netsuite.com/portal/pricing.shtml" },
  odoo: { label: "Odoo pricing", url: "https://www.odoo.com/pricing" },
  qbe: { label: "QuickBooks Desktop Enterprise pricing (Intuit US)", url: "https://quickbooks.intuit.com/desktop/enterprise/pricing/" },
  b1: { label: "SAP Business One overview (SAP)", url: "https://www.sap.com/products/erp/business-one.html" },
};

export const usGuides: Guide[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "1099-threshold-2026",
    title: "1099 Threshold 2026: The New $2,000 Rule for 1099-NEC and 1099-MISC",
    metaTitle: "1099 Threshold 2026: New $2,000 Rule Explained",
    metaDescription: "The 1099-NEC and 1099-MISC threshold rose from $600 to $2,000 for payments made in 2026. What changed, what didn't, deadlines and a year-end checklist.",
    dek: "For payments made in 2026, you generally file Form 1099-NEC or 1099-MISC only when you pay someone $2,000 or more, up from $600. Here's exactly what changed, what didn't, and what to update in your accounting system before year-end.",
    keywords: ["1099 threshold 2026", "1099-nec threshold 2026", "1099 $2000 rule", "1099-misc threshold 2026", "1099 changes 2026", "do i need to file a 1099"],
    topic: "tax",
    trending: true,
    category: "accounting-software",
    market: "US",
    image: images.ownerDesk,
    readMinutes: 9,
    published: D,
    updated: D,
    related: ["quickbooks-online", "sage-intacct", "gusto", "quickbooks-payroll"],
    relatedGuides: ["accounts-payable-automation", "month-end-close-checklist", "cash-vs-accrual-accounting"],
    keyTakeaways: [
      "For payments made in 2026, the Form 1099-NEC and most Form 1099-MISC thresholds are $2,000, up from $600 (P.L. 119-21, the One Big Beautiful Bill Act).",
      "Payments made in 2025 still use the $600 threshold, so the forms you file in early 2026 follow the old rule.",
      "Some thresholds didn't change: $600 for gross proceeds paid to attorneys (1099-MISC box 10) and $10 for royalties.",
      "Form 1099-NEC is still due January 31. Form 1099-MISC is due February 28 on paper or March 31 if you file electronically.",
      "Update vendor 1099 settings in your accounting or AP software before you run 2026 year-end reports.",
    ],
    body: `
## What changed

Public Law 119-21, commonly called the One Big Beautiful Bill Act, raised the minimum payment that triggers certain information returns. The IRS instructions for Forms 1099-MISC and 1099-NEC (December 2026 revision) say that for tax years beginning after 2025, the threshold for reporting these payments and for backup withholding **increased to $2,000**, and it may be adjusted for inflation starting in calendar year 2027.

In practice:

| Payments made in | Typical 1099-NEC / 1099-MISC threshold | When you file |
|---|---|---|
| 2025 | $600 | Early 2026 |
| 2026 | **$2,000** | Early 2027 |
| 2027 and later | $2,000, adjusted for inflation | Early the following year |

This guide is general information, not tax advice. Confirm your situation with a tax professional.

## When you must file Form 1099-NEC

Under the December 2026 instructions, you file Form 1099-NEC for each person you paid **at least $2,000** during the year, in the course of your trade or business, for:

- **services performed by someone who isn't your employee** (including parts and materials), or
- **payments to an attorney** for legal services (box 1a).

The IRS lists four conditions. Generally, you report a payment as nonemployee compensation if:

1. it was made to someone who isn't your employee;
2. it was for services in the course of your trade or business (including government agencies and nonprofit organizations);
3. it was made to an individual, partnership, estate or, in some cases, a corporation; and
4. you paid that payee at least $2,000 during the year.

Personal payments aren't reportable. Only payments made in the course of a trade or business count.

## Form 1099-MISC thresholds for 2026

| Payment type | 2026 threshold | 1099-MISC box |
|---|---|---|
| Rents | $2,000 | Box 1 |
| Prizes, awards and other income payments | $2,000 | Box 3 |
| Medical and health care payments | $2,000 | Box 6 |
| Crop insurance proceeds | $2,000 | Box 9 |
| **Gross proceeds paid to an attorney** | **$600 (unchanged)** | Box 10 |
| **Royalties** | **$10 (unchanged)** | Box 2 |
| Fishing boat proceeds | Any amount | Box 5 |
| Federal income tax withheld under backup withholding | Any amount | Box 4 |

Sales of $5,000 or more of consumer products to a buyer for resale can be reported on Form 1099-NEC (box 2) or Form 1099-MISC (box 7).

## What didn't change

- **Deadlines.** File Form 1099-NEC with the IRS by **January 31**. File Form 1099-MISC by **February 28** on paper or **March 31** electronically. If a date falls on a weekend or legal holiday, the deadline moves to the next business day.
- **Electronic filing.** If you file 10 or more information returns in total (all types combined), you must file them electronically.
- **Most payments to corporations** are still exempt, including LLCs taxed as C or S corporations. Exceptions include attorney fees and medical and health care payments.
- **Exempt payment types** such as payments for merchandise, freight, storage and telephone service, and wages paid to employees (which go on Form W-2).

## New boxes on the 2026 forms

The December 2026 revisions of Forms 1099-NEC and 1099-MISC add boxes for **cash tips** (with a Treasury tipped occupation code) and for **overtime compensation**, which P.L. 119-21 requires to be reported. If you pay tipped or hourly contractors, check whether these boxes apply to you.

## Worked example

These are example payments for one business in 2026:

| Payee | Type | Paid in 2026 | Form needed? |
|---|---|---|---|
| Freelance designer (sole proprietor) | Services | $1,800 | No: under $2,000 |
| IT contractor (single-member LLC, not taxed as a corporation) | Services | $9,500 | Yes: 1099-NEC |
| Law firm | Legal services | $4,000 | Yes: 1099-NEC (attorney) |
| Office landlord (individual) | Rent | $36,000 | Yes: 1099-MISC box 1 |
| Software company (C corporation) | Subscription | $12,000 | No: corporation, and not a service by a contractor |

## Year-end checklist for finance teams

1. **Collect a Form W-9 from every new vendor** before you pay them, so you have a correct taxpayer identification number (TIN).
2. **Review vendor 1099 flags** in your accounting or AP system: which vendors are 1099-eligible, and which box their payments map to.
3. **Update the reporting threshold** if your software uses a configurable minimum. Many systems were set to $600 for years.
4. **Run a 1099 vendor report** for calendar-year 2026 payments and compare it with your AP ledger.
5. **Check payment methods.** Payments made by credit card or through a payment network are generally reported by the payment processor on Form 1099-K, not by you on Form 1099-NEC.
6. **E-file if you have 10 or more returns**, and send recipient copies on time.

## How software helps

Most accounting and AP systems track 1099 vendors and produce year-end 1099 reports or files. Before December 31, confirm three things with your vendor or administrator: that the **2026 threshold** is set correctly, that **new boxes** (tips and overtime) are supported if you need them, and how the system **e-files** or exports for e-filing. If you're still tracking 1099 vendors in a spreadsheet, it's worth automating this as part of your [accounts payable process](/guides/accounts-payable-automation).
`,
    faqs: [
      { q: "What is the 1099 threshold for 2026?", a: "For payments made in 2026, the threshold for Form 1099-NEC and most Form 1099-MISC payments is $2,000, up from $600. It may be adjusted for inflation starting in 2027." },
      { q: "Do I still use $600 for the 1099s I file in early 2026?", a: "Yes. Forms filed in early 2026 report payments made in 2025, and the threshold for 2025 payments is $600." },
      { q: "Did the attorney threshold change?", a: "Payments to an attorney for legal services go on Form 1099-NEC at $2,000. Gross proceeds paid to an attorney, such as a settlement paid through a law firm, still use a $600 threshold on Form 1099-MISC box 10." },
      { q: "When is Form 1099-NEC due?", a: "Form 1099-NEC is due to the IRS by January 31. If January 31 falls on a weekend or legal holiday, it's due the next business day." },
      { q: "Do I need to send a 1099 to a corporation?", a: "Generally no, including LLCs taxed as C or S corporations. Exceptions include attorney fees and medical and health care payments." },
    ],
    sources: [SRC.irs1099, SRC.irsRequired, SRC.irsW9],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "general-ledger-explained",
    title: "What Is a General Ledger? How It Works, With Examples",
    metaTitle: "What Is a General Ledger? How It Works + Examples",
    metaDescription: "A general ledger is the master record of every financial transaction. How it works, journal vs. subledger vs. GL, examples, and when to upgrade.",
    dek: "The general ledger is the master record behind every financial statement you produce. Here's how it works, how it differs from journals and subledgers, and the signs your business has outgrown the one you have.",
    keywords: ["general ledger", "what is a general ledger", "general ledger accounting", "general ledger example", "general ledger vs subledger", "general ledger software"],
    topic: "accounting",
    category: "accounting-software",
    market: "ALL",
    image: images.paperLaptop,
    readMinutes: 8,
    published: D,
    updated: D,
    related: ["sage-intacct", "quickbooks-online", "netsuite", "dynamics-365-business-central"],
    relatedGuides: ["chart-of-accounts-guide", "month-end-close-checklist", "multi-entity-accounting-consolidation"],
    keyTakeaways: [
      "The general ledger (GL) holds every account and every posted transaction; your financial statements are built from it.",
      "Journals record entries in date order, subledgers hold the detail (customers, vendors, assets) and the GL holds the account totals.",
      "Reconcile bank accounts and subledger control accounts against the GL at least monthly.",
      "Growing companies move to a dimensional GL so the chart of accounts stays short while reports can still be sliced by department, location, entity or project.",
    ],
    body: `
## What is a general ledger?

A **general ledger (GL)** is the master record of a company's finances. Every transaction your business records, from a customer invoice to a payroll run, ends up as debits and credits to accounts in the general ledger. Your balance sheet and income statement are built from it, and your tax return and audit trace back to it.

Think of it as the single source of truth for your books. Subledgers and source documents hold the detail; the general ledger holds the balances that your financial statements rely on.

## How the general ledger works

Almost every business uses **double-entry accounting**: each transaction touches at least two accounts, and total debits always equal total credits.

1. **A transaction happens.** You invoice a customer, pay a supplier or run payroll.
2. **It's recorded as a journal entry**, either automatically by a module such as accounts receivable, or manually by your accountant.
3. **The entry posts to the general ledger**, updating each account's balance.
4. **At period end, you run a trial balance** to confirm that debits equal credits.
5. **You record adjusting entries**, such as accruals, prepaid expenses and depreciation, and close the period.
6. **Financial statements are produced** from the adjusted balances.

### Example: three everyday entries

These amounts are examples.

| Transaction | Debit | Credit |
|---|---|---|
| Invoice a customer $5,000 for services | Accounts receivable $5,000 | Service revenue $5,000 |
| The customer pays the invoice | Cash $5,000 | Accounts receivable $5,000 |
| Receive a $1,200 bill for software | Software expense $1,200 | Accounts payable $1,200 |

After these entries, the ledger shows $5,000 more cash, no net change in receivables, $1,200 owed to the supplier, $5,000 of revenue and $1,200 of expense.

## What's in a general ledger

The GL is organized by your [chart of accounts](/guides/chart-of-accounts-guide). Every account belongs to one of five types:

| Account type | What it tracks | Normal balance | Financial statement |
|---|---|---|---|
| Assets | Cash, receivables, inventory, equipment | Debit | Balance sheet |
| Liabilities | Payables, loans, accrued expenses, deferred revenue | Credit | Balance sheet |
| Equity | Owner investment, retained earnings | Credit | Balance sheet |
| Revenue | Sales and other income | Credit | Income statement |
| Expenses | Cost of goods sold, salaries, rent, software | Debit | Income statement |

For each account, the ledger lists every posted entry with its date, description, reference (such as an invoice or bill number), debit or credit amount and running balance.

## Journal vs. subledger vs. general ledger

| | Journal | Subledger | General ledger |
|---|---|---|---|
| What it is | Entries in the order they're recorded | Detail for one area, such as AP, AR, inventory or fixed assets | Every account, with its posted entries and balance |
| Level of detail | Each transaction | Each vendor, customer, item or asset | Account totals |
| Used for | Recording | Day-to-day management | Financial statements, tax and audit |

In modern accounting software you rarely post to the GL by hand. The AP, AR, payroll and inventory modules create the entries; your team reviews, reconciles and approves them.

## Keeping the general ledger accurate

Reconcile at least monthly:

- **Bank and credit card accounts** against statements.
- **Subledger control accounts** (AR, AP, inventory, fixed assets) against their detail.
- **Accruals and prepaids** against supporting schedules.
- **Intercompany balances**, if you run more than one entity.

Lock each period once it's closed, so nothing posts into it by accident, and review the audit trail for manual journal entries. Our [month-end close checklist](/guides/month-end-close-checklist) walks through the full sequence.

## Signs you've outgrown your general ledger

Entry-level accounting software works well until the business adds complexity. Watch for:

- **A chart of accounts that keeps growing** because you add accounts for every department, location or project.
- **Consolidation in spreadsheets** because each entity lives in its own file.
- **Reports that need manual rework** before leadership, lenders or investors see them.
- **A close that takes more than a week** because reconciliations and eliminations are manual.

Mid-market systems solve this with a **dimensional general ledger**: you keep one lean chart of accounts and tag each entry with dimensions such as department, location, entity, project or customer, then report on any combination. Sage Intacct is built around this approach, with dimensional reporting and multi-entity consolidation at its core. Other systems offer similar tagging under names such as classes, segments or tags. If several entities are involved, read our [multi-entity consolidation guide](/guides/multi-entity-accounting-consolidation).

## What to look for in general ledger software

1. **Structure:** dimensions or tags, so the chart of accounts stays short.
2. **Controls:** approval workflows, period locks and a complete audit trail.
3. **Multi-entity support:** shared charts of accounts, intercompany entries and automatic eliminations.
4. **Reporting:** financial statements and management reports without exporting to spreadsheets.
5. **Integrations:** payroll, banking, CRM and billing feeding the GL automatically.

Compare options in our [accounting software rankings](/accounting-software) and [ERP rankings](/erp-software).
`,
    faqs: [
      { q: "What is the purpose of a general ledger?", a: "It's the complete record of every account and every posted transaction. Financial statements, tax returns and audits are all built from it." },
      { q: "Is the general ledger the same as a trial balance?", a: "No. The trial balance is a report that lists the balance of every general ledger account at a point in time, to confirm total debits equal total credits." },
      { q: "What's the difference between a general ledger and a subledger?", a: "A subledger holds detail for one area, such as each customer in accounts receivable. The general ledger holds the summary balance for that area in a control account." },
      { q: "How often should the general ledger be reconciled?", a: "At least monthly, as part of the month-end close. High-volume accounts such as bank accounts are often reconciled weekly or daily." },
      { q: "What is a dimensional general ledger?", a: "A general ledger in which each entry is tagged with attributes such as department, location, entity or project. You keep fewer accounts and can still report on any combination of dimensions." },
    ],
    sources: [SRC.intacct],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "chart-of-accounts-guide",
    title: "Chart of Accounts: How to Set One Up (With a Sample for US Businesses)",
    metaTitle: "Chart of Accounts: Setup Guide & Sample (2026)",
    metaDescription: "How to build a chart of accounts: numbering ranges, a sample chart for a US business, a 7-step setup and the mistakes that make reporting harder as you grow.",
    dek: "A good chart of accounts makes every report easier; a bloated one slows down every close. Here's how to structure yours, with a sample for a US business and the design choices that scale.",
    keywords: ["chart of accounts", "chart of accounts example", "sample chart of accounts", "how to set up a chart of accounts", "chart of accounts numbering", "chart of accounts best practices"],
    topic: "accounting",
    category: "accounting-software",
    market: "ALL",
    image: images.documentsTable,
    readMinutes: 9,
    published: D,
    updated: D,
    related: ["sage-intacct", "quickbooks-online", "xero", "netsuite"],
    relatedGuides: ["general-ledger-explained", "quickbooks-to-sage-intacct-migration", "multi-entity-accounting-consolidation"],
    keyTakeaways: [
      "A chart of accounts (COA) lists every account in your general ledger, grouped as assets, liabilities, equity, revenue and expenses.",
      "Use numbered ranges (for example 1000s for assets, 2000s for liabilities) and leave gaps so you can add accounts later.",
      "Don't create accounts for each department, location or project; use classes, tags or dimensions instead.",
      "Decide who can add accounts, and review the chart at least once a year.",
    ],
    body: `
## What is a chart of accounts?

A **chart of accounts (COA)** is the list of every account in your [general ledger](/guides/general-ledger-explained), organized so that your financial statements build themselves. Each account has a number, a name and a type, and every transaction you record lands in one or more of them.

Your chart of accounts decides what your reports can show. Get it right and month-end reporting is fast and consistent; let it sprawl and every report needs manual cleanup.

## The five account types

| Type | Normal balance | Examples |
|---|---|---|
| Assets | Debit | Cash, accounts receivable, inventory, prepaid expenses, equipment |
| Liabilities | Credit | Accounts payable, credit cards, accrued expenses, payroll liabilities, loans |
| Equity | Credit | Owner's capital or common stock, retained earnings |
| Revenue | Credit | Product revenue, service revenue, other income |
| Expenses | Debit | Cost of goods sold, salaries, rent, software, marketing |

Assets, liabilities and equity make up the **balance sheet**. Revenue and expenses make up the **income statement**.

## A common numbering structure

There's no single required standard, but most US businesses use ranges like these:

| Range | Account type |
|---|---|
| 1000–1999 | Assets |
| 2000–2999 | Liabilities |
| 3000–3999 | Equity |
| 4000–4999 | Revenue |
| 5000–5999 | Cost of goods sold |
| 6000–7999 | Operating expenses |
| 8000–8999 | Other income and expense, taxes |

Leave gaps (1000, 1010, 1020 rather than 1000, 1001, 1002) so you can insert accounts later without renumbering.

## Sample chart of accounts for a US business

This is an example for a small to mid-sized company that sells products and services. Adapt it with your accountant.

| Number | Account | Type |
|---|---|---|
| 1000 | Cash: operating account | Asset |
| 1010 | Cash: payroll account | Asset |
| 1100 | Accounts receivable | Asset |
| 1200 | Inventory | Asset |
| 1300 | Prepaid expenses | Asset |
| 1500 | Equipment | Asset |
| 1550 | Accumulated depreciation: equipment | Asset (contra) |
| 2000 | Accounts payable | Liability |
| 2100 | Credit cards payable | Liability |
| 2200 | Accrued expenses | Liability |
| 2300 | Payroll liabilities | Liability |
| 2400 | Sales tax payable | Liability |
| 2500 | Deferred revenue | Liability |
| 2700 | Long-term debt | Liability |
| 3000 | Common stock or owner's capital | Equity |
| 3900 | Retained earnings | Equity |
| 4000 | Product revenue | Revenue |
| 4100 | Service revenue | Revenue |
| 5000 | Cost of goods sold | Cost of goods sold |
| 6000 | Salaries and wages | Expense |
| 6100 | Payroll taxes and benefits | Expense |
| 6200 | Rent and occupancy | Expense |
| 6300 | Software and subscriptions | Expense |
| 6400 | Marketing and advertising | Expense |
| 6500 | Professional fees | Expense |
| 8000 | Interest expense | Other expense |
| 8900 | Income tax expense | Tax |

Notice what isn't there: no "Salaries: Sales", "Salaries: Engineering" or "Rent: Chicago office". Those splits belong in departments, locations or other dimensions, not in separate accounts.

## How to set up a chart of accounts in 7 steps

1. **Start from your software's or industry's template.** Most accounting systems offer one; trim what you don't need.
2. **Choose a numbering scheme** with ranges and gaps, and document it.
3. **Build the accounts your financial statements need**: the lines you'd show a lender, investor or board.
4. **Move departments, locations, entities and projects into dimensions** (also called classes, tags or segments) instead of creating accounts for each.
5. **Map accounts to your tax return** with your tax preparer, so year-end tax work doesn't require reclassifying.
6. **Set rules for changes**: who can add or rename accounts, and how new accounts are approved.
7. **Write a short account guide** describing what belongs in each account, so everyone codes transactions the same way.

## Best practices that scale

- **Keep it lean.** Most companies need far fewer accounts than they think. Every account you add is one more to reconcile.
- **Use consistent names**, for example "Software and subscriptions", not a mix of "Software", "SaaS" and "Subscriptions".
- **Separate cost of goods sold from operating expenses** so gross margin is visible.
- **Use contra accounts** (such as accumulated depreciation) rather than netting balances.
- **Deactivate rather than delete** accounts that have history.
- **Review annually**, ideally before your fiscal year starts.

## Common mistakes

- **One account per department or location.** It multiplies accounts and still makes cross-department reporting hard.
- **Catch-all accounts** such as "Miscellaneous expense" that grow into a large, unexplained balance.
- **Coding by vendor** ("Amazon", "Office Depot") instead of by what was bought.
- **Changing the structure mid-year**, which breaks year-over-year comparisons.

## Multi-entity companies

If you run several legal entities, use **one shared chart of accounts** across all of them, with the entity as a dimension. That makes consolidation and intercompany eliminations far simpler. Dimensional systems such as Sage Intacct are designed for this: Sage positions dimensional reporting as a way to keep the chart of accounts short while reports stay flexible. See our [multi-entity consolidation guide](/guides/multi-entity-accounting-consolidation).

## Restructuring during a software migration

Moving to a new system is the best time to clean up a bloated chart of accounts: map old accounts to a leaner structure, convert department and location accounts into dimensions, and bring over history at a summarized level. Our [QuickBooks to Sage Intacct migration guide](/guides/quickbooks-to-sage-intacct-migration) covers the mapping step in detail.
`,
    faqs: [
      { q: "How many accounts should a chart of accounts have?", a: "As few as you need to produce the financial statements and tax return you need. Small businesses often run well with a few dozen accounts; splits by department, location or project should be dimensions, not accounts." },
      { q: "Is there a standard chart of accounts in the US?", a: "There's no single required standard for private companies. Most use numbered ranges such as 1000s for assets, 2000s for liabilities, 3000s for equity, 4000s for revenue and 5000s and up for costs and expenses." },
      { q: "What's the difference between a chart of accounts and a general ledger?", a: "The chart of accounts is the list of accounts. The general ledger holds every transaction posted to those accounts and their balances." },
      { q: "Should departments be separate accounts?", a: "Usually not. Use departments, classes, tags or dimensions so one expense account can be reported by department, location or project." },
      { q: "Can I change my chart of accounts later?", a: "Yes, but changes mid-year make comparisons harder. Plan changes for the start of a fiscal year or a system migration, and deactivate old accounts rather than deleting them." },
    ],
    sources: [SRC.intacct],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "cash-vs-accrual-accounting",
    title: "Cash vs. Accrual Accounting: Differences, Examples and IRS Rules for 2026",
    metaTitle: "Cash vs. Accrual Accounting: Key Differences (2026)",
    metaDescription: "Cash vs. accrual accounting explained with examples, pros and cons, and the 2026 IRS gross receipts test ($32 million) that decides who can use the cash method.",
    dek: "Cash accounting records money when it moves; accrual accounting records it when it's earned or owed. Here's how the two compare, when the IRS requires accrual, and when growing companies should switch.",
    keywords: ["cash vs accrual accounting", "cash basis vs accrual basis", "accrual accounting", "cash basis accounting", "gross receipts test 2026", "when to switch to accrual accounting"],
    topic: "accounting",
    category: "accounting-software",
    market: "US",
    image: images.calculatorPaper,
    readMinutes: 9,
    published: D,
    updated: D,
    related: ["quickbooks-online", "sage-intacct", "xero", "netsuite"],
    relatedGuides: ["general-ledger-explained", "outgrowing-quickbooks", "1099-threshold-2026"],
    keyTakeaways: [
      "Cash basis records revenue when cash arrives and expenses when you pay; accrual basis records them when they're earned or incurred.",
      "For tax years beginning in 2026, C corporations and partnerships with a C corporation partner can use the cash method only if average annual gross receipts for the prior three years are $32 million or less (IRS Rev. Proc. 2025-32).",
      "Lenders, investors and auditors generally expect accrual-basis financial statements prepared under GAAP.",
      "Many businesses keep accrual books for management and file taxes on the cash method; changing a tax method generally requires IRS consent on Form 3115.",
    ],
    body: `
## The short answer

- **Cash basis:** record revenue when you receive cash and expenses when you pay them.
- **Accrual basis:** record revenue when you earn it and expenses when you incur them, regardless of when cash moves.

Cash accounting is simpler. Accrual accounting gives a truer picture of profitability and is what lenders, investors and auditors generally expect.

This guide is general information, not tax or accounting advice.

## Side-by-side example

These numbers are an example. In December, a company does $10,000 of work and invoices the customer, who pays in January. It also receives a $3,000 supplier bill in December and pays it in January.

| | Cash basis | Accrual basis |
|---|---|---|
| December revenue | $0 | $10,000 |
| December expenses | $0 | $3,000 |
| **December profit** | **$0** | **$7,000** |
| January revenue | $10,000 | $0 |
| January expenses | $3,000 | $0 |
| **January profit** | **$7,000** | **$0** |

Over the two months the total is the same, but the timing is different. Under the cash method, December looks quiet and January looks strong; under accrual, the profit appears in the month the work was done.

## Key differences

| | Cash basis | Accrual basis |
|---|---|---|
| Revenue recognized | When cash is received | When earned |
| Expenses recognized | When paid | When incurred |
| Receivables and payables on the balance sheet | No | Yes |
| Matches revenue with related costs | No | Yes |
| GAAP-compliant | No | Yes |
| Effort | Lower | Higher: accruals, deferrals and adjustments |
| Best for | Very small businesses, simple service firms | Growing companies, inventory, lenders, investors, audits |

## IRS rules: who can use the cash method in 2026

For tax purposes, section 448 of the Internal Revenue Code limits the cash method for **C corporations** and **partnerships that have a C corporation as a partner**. They can use the cash method only if they meet the **gross receipts test**.

For taxable years beginning in **2026**, an entity meets the test if its **average annual gross receipts for the three prior tax years don't exceed $32,000,000** (IRS Rev. Proc. 2025-32, section 4.30). The figure is adjusted for inflation each year; for 2025 it was $31,000,000.

Other points to know:

- **Tax shelters** can't use the cash method, whatever their size.
- Businesses that meet the gross receipts test can generally also use **simplified inventory and accounting rules**. IRS Publication 538 explains the options.
- Your **tax method and your book method can differ**. Many companies keep accrual books for management reporting and lenders, and file taxes on the cash method if they're eligible.
- **Changing your tax accounting method generally requires IRS consent**, usually by filing Form 3115. Plan the change with your tax advisor.

## Pros and cons

**Cash basis**

- Simple to run, and taxable income follows cash in the bank.
- Can make performance swing from month to month, hides what customers owe you and what you owe suppliers, and isn't accepted for GAAP financial statements.

**Accrual basis**

- Shows true profitability by period, tracks receivables and payables, and is required for GAAP statements and audits.
- Takes more work: accruals, deferred revenue, prepaid expenses and month-end adjustments.

There's also a middle ground, **modified cash basis**, which uses cash accounting for most items but records some long-term assets and liabilities on an accrual basis. It isn't GAAP, but some smaller organizations use it for internal reporting.

## When to switch to accrual

Consider accrual-basis books if:

- you're approaching the **$32 million** gross receipts limit and you're a C corporation or have a C corporation partner;
- a **lender, investor or board** wants GAAP financial statements or audited statements;
- you **carry inventory** or have significant receivables and payables;
- you sell **subscriptions, retainers or multi-month contracts**, where revenue needs to be recognized over time (see our [ASC 606 guide](/guides/asc-606-saas-revenue-recognition));
- your monthly results swing so much that leadership can't use them.

## What software can do

Most accounting software can produce reports on either basis. QuickBooks Online, for example, lets you run many reports on a cash or accrual basis. Mid-market financial systems such as Sage Intacct, NetSuite and Business Central are designed around accrual accounting, with accruals, deferrals, revenue recognition and audit trails built in. If you're moving from cash to accrual as you grow, it's often the right moment to [reassess whether you've outgrown entry-level software](/guides/outgrowing-quickbooks).
`,
    faqs: [
      { q: "What is the main difference between cash and accrual accounting?", a: "Timing. Cash accounting records revenue and expenses when cash moves; accrual accounting records them when they're earned or incurred." },
      { q: "What is the gross receipts test for 2026?", a: "For taxable years beginning in 2026, a C corporation or a partnership with a C corporation partner can use the cash method if its average annual gross receipts for the three prior years don't exceed $32 million (IRS Rev. Proc. 2025-32)." },
      { q: "Is accrual accounting required by GAAP?", a: "Yes. Financial statements prepared under US GAAP use the accrual basis." },
      { q: "Can I keep accrual books but file taxes on the cash method?", a: "Often, yes, if you're eligible for the cash method. Many companies keep accrual books for management and lenders and reconcile to cash-basis taxable income. Confirm with your tax advisor." },
      { q: "How do I change from cash to accrual for taxes?", a: "Changing your tax accounting method generally requires IRS consent, usually by filing Form 3115. IRS Publication 538 explains the process." },
    ],
    sources: [SRC.irsIrb, SRC.irsP538],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "accounts-payable-automation",
    title: "Accounts Payable Automation: How It Works, Three-Way Matching and How to Choose Software",
    metaTitle: "Accounts Payable Automation: Complete Guide (2026)",
    metaDescription: "How AP automation works, from invoice capture and three-way matching to approvals and payments, plus fraud controls and a checklist for choosing AP software.",
    dek: "AP automation takes invoices from the inbox to payment with less keying, fewer errors and stronger controls. Here's how the process works, what three-way matching means, and how to choose between standalone AP tools and the AP built into your ERP.",
    keywords: ["accounts payable automation", "ap automation software", "accounts payable process", "three way match", "ap automation", "invoice automation"],
    topic: "accounting",
    category: "accounting-software",
    market: "ALL",
    image: images.heroLaptop,
    readMinutes: 10,
    published: D,
    updated: D,
    related: ["sage-intacct", "netsuite", "dynamics-365-business-central", "acumatica"],
    relatedGuides: ["month-end-close-checklist", "1099-threshold-2026", "ai-agents-in-accounting"],
    keyTakeaways: [
      "AP automation captures invoice data, codes it, routes it for approval, matches it to purchase orders and receipts, and schedules payment.",
      "Three-way matching compares the purchase order, the receiving record and the invoice before anything is paid.",
      "Measure your own baseline (invoices per month, cycle time, exceptions, late fees) before buying, so you can prove the result.",
      "Build fraud controls into the process, especially for changes to vendor bank details.",
    ],
    body: `
## What is accounts payable automation?

**Accounts payable (AP) automation** uses software to handle supplier invoices from receipt to payment with as little manual work as possible. Instead of keying invoices, chasing approvals by email and cutting checks, the system captures invoice data, applies your coding and approval rules, matches invoices to orders, and pays on schedule.

## The accounts payable process, step by step

| Step | Manual process | Automated process |
|---|---|---|
| 1. Receive invoice | Paper or PDF arrives in an inbox | Invoices arrive in a dedicated inbox or vendor portal and are captured automatically |
| 2. Capture data | Someone keys vendor, amount, dates and lines | Data is extracted from the document and checked against the vendor record |
| 3. Code the invoice | Accountant picks GL accounts and departments | Coding is suggested from history, the purchase order or rules |
| 4. Match | Someone compares invoice with PO and receipt | Two- or three-way match runs automatically, with tolerances |
| 5. Approve | Email chains and signatures | Workflow routes to the right approver by amount, department or vendor |
| 6. Pay | Checks or manual bank uploads | Scheduled ACH, card or check runs, with approvals |
| 7. Record and reconcile | Manual entry and reconciliation | Payment posts to the GL and reconciles to the bank feed |

## Three-way matching explained

**Three-way matching** compares three documents before an invoice is paid:

1. the **purchase order** (what you agreed to buy, at what price);
2. the **receiving record** (what actually arrived); and
3. the **supplier invoice** (what you're being billed).

If quantities and prices agree within your tolerance, the invoice can be approved automatically. If not, it goes to an exception queue.

**Example:** you ordered 100 units at $20. The warehouse received 95. The invoice bills 100 units at $20 ($2,000). A three-way match flags the 5-unit difference, so you pay $1,900 or wait for the rest of the shipment, rather than paying for goods you didn't receive.

**Two-way matching** compares only the PO and the invoice. It's common for services, where there's no physical receipt.

## What AP automation software does

- **Invoice capture:** email inboxes, vendor portals and document recognition that extract header and line details.
- **Coding suggestions:** GL account, department, location and project based on history and rules.
- **Approval workflows:** routing by amount, entity, department or vendor, with mobile approvals and delegation.
- **Matching:** two- and three-way, with tolerances and exception queues.
- **Payments:** ACH, virtual card and check, with payment approvals and positive pay where your bank supports it.
- **Vendor management:** W-9 collection, 1099 tracking and vendor self-service.
- **Audit trail:** who entered, changed and approved each invoice and payment.

## Standalone AP software vs. AP built into your ERP

| | Standalone AP platform | AP built into your financial system or ERP |
|---|---|---|
| Strengths | Specialized capture and payment features, often quick to deploy | One system, one vendor record, no sync to maintain |
| Watch for | Integration with your GL and purchasing, duplicate vendor records, sync errors | Capture and payment features may be less specialized |
| Best for | Companies on entry-level accounting software, or with heavy payment volume | Mid-market companies standardizing on one financial system |

Mid-market systems increasingly build AP automation in. Sage Intacct, for example, includes an **AP Automation agent** among its AI agents, alongside a close agent and a financial assurance agent that reviews journal entries as they post. NetSuite, Business Central and Acumatica each support purchase orders, approvals and payments, and also work with third-party AP tools. Confirm exactly what's included in your edition and what's an add-on.

## Controls that prevent fraud and errors

AP is a common target for fraud. Build these controls into your process:

- **Verify every vendor bank-detail change** by calling a known number on file, never a number in the request.
- **Separate duties:** the person who adds vendors shouldn't approve invoices or release payments.
- **Require approvals for payments**, not just invoices, above a set amount.
- **Flag duplicates:** same vendor, invoice number and amount.
- **Review new vendors** and dormant vendors that suddenly receive payments.

## How to measure ROI

Industry benchmarks vary widely, so measure your own baseline for a typical month before you buy:

1. Invoices processed per month.
2. Average days from invoice receipt to approval, and to payment.
3. Hours spent on AP each week.
4. Late-payment fees and missed early-payment discounts.
5. Exceptions and duplicate payments caught (or missed).

Re-measure three months after go-live. Those numbers, not a vendor's case study, are what justify the project to your CFO.

## Checklist for choosing AP automation software

1. Does it integrate natively with your GL and purchasing, including dimensions and multiple entities?
2. How does it handle line-level coding and three-way matching for inventory purchases?
3. Can approval rules follow your delegation of authority?
4. Which payment methods are supported, and who holds the funds during payment?
5. How are vendor bank changes verified?
6. Does it track 1099 vendors and support the [2026 $2,000 threshold](/guides/1099-threshold-2026)?
7. What does pricing depend on: invoices, users, entities, payment volume?
8. Who implements it, and how long does a typical rollout take for a company your size?

AP automation also shortens your [month-end close](/guides/month-end-close-checklist), because accruals and reconciliations start from clean, coded data.
`,
    faqs: [
      { q: "What is accounts payable automation?", a: "Software that handles supplier invoices from receipt to payment: capturing invoice data, coding it, routing it for approval, matching it to purchase orders and receipts, and scheduling payment." },
      { q: "What is three-way matching in accounts payable?", a: "Comparing the purchase order, the receiving record and the supplier invoice before paying. If quantities and prices match within tolerance, the invoice is approved; if not, it goes to review." },
      { q: "What's the difference between two-way and three-way matching?", a: "Two-way matching compares the purchase order and the invoice. Three-way matching also compares what was actually received, which matters for physical goods." },
      { q: "Should I buy standalone AP software or use my ERP's AP?", a: "If your financial system has strong built-in AP, one system is simpler. Standalone platforms make sense when you need specialized capture or payments, or when your accounting software's AP is basic." },
      { q: "How do I prevent vendor payment fraud?", a: "Verify every bank-detail change by calling a known contact, separate the duties of adding vendors and releasing payments, require payment approvals and flag duplicate invoices." },
    ],
    sources: [SRC.intacct],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "cash-flow-forecast-guide",
    title: "How to Build a Cash Flow Forecast (Including a 13-Week Forecast)",
    metaTitle: "How to Build a Cash Flow Forecast (13-Week Method)",
    metaDescription: "Build a cash flow forecast step by step: direct vs. indirect methods, a 13-week forecast structure, the drivers that matter (DSO, DPO) and common mistakes.",
    dek: "Profit doesn't pay the bills; cash does. Here's how to build a cash flow forecast that leadership can actually use, starting with a 13-week rolling forecast and the drivers that move it.",
    keywords: ["cash flow forecast", "cash flow forecasting", "13 week cash flow forecast", "how to create a cash flow forecast", "direct vs indirect cash flow forecast", "cash flow projection"],
    topic: "accounting",
    category: "accounting-software",
    market: "ALL",
    image: images.reportCharts,
    readMinutes: 9,
    published: D,
    updated: D,
    related: ["sage-intacct", "netsuite", "quickbooks-online", "dynamics-365-business-central"],
    relatedGuides: ["month-end-close-checklist", "accounts-payable-automation", "cash-vs-accrual-accounting"],
    keyTakeaways: [
      "A cash flow forecast projects cash coming in and going out so you can see shortfalls before they happen.",
      "Use the direct method (receipts and payments) for short-term forecasts and the indirect method (from net income) for longer-range planning.",
      "A 13-week rolling forecast, updated weekly, is the standard tool for managing near-term liquidity.",
      "Compare forecast with actual every week; the variances teach you which assumptions to fix.",
    ],
    body: `
## What is a cash flow forecast?

A **cash flow forecast** estimates the cash your business will receive and spend over a future period, and the resulting cash balance at the end of each week or month. It tells you whether you can make payroll, pay suppliers and fund growth, and when you might need to draw on a credit line.

It's different from a profit forecast. A profitable company can still run out of cash if customers pay slowly, inventory builds up or large payments fall due at once.

## Direct vs. indirect method

| | Direct method | Indirect method |
|---|---|---|
| Starts from | Expected receipts and payments | Forecast net income |
| Adjusts for | Nothing: it's built from cash items | Non-cash items (depreciation) and working-capital changes |
| Best horizon | Days to about 13 weeks | Months to years |
| Detail | Customer and vendor level | Summary |
| Typical use | Liquidity management, treasury | Budgeting, strategic planning, lender models |

Most finance teams use both: a **direct 13-week forecast** for operations and an **indirect monthly forecast** tied to the budget.

## How to build a 13-week cash flow forecast

1. **Start with today's cash.** Use reconciled bank balances, not the GL balance from last month.
2. **Forecast receipts by week.** Start from open receivables and their expected payment dates, then add new sales using your typical collection pattern (for example, the share of invoices paid within 30, 45 and 60 days).
3. **Forecast disbursements by week.** Include payroll and payroll taxes, rent, scheduled supplier payments from open payables, debt service, taxes and planned capital spending.
4. **Calculate net cash flow and ending balance** for each week.
5. **Set a minimum cash threshold** and flag weeks that fall below it.
6. **Add financing**: credit-line draws or repayments needed to stay above the threshold.
7. **Roll it forward weekly**: drop the past week, add a new week 13, and update assumptions.

### Example layout

These figures are an example.

| | Week 1 | Week 2 | Week 3 | Week 4 |
|---|---|---|---|---|
| Opening cash | $250,000 | $236,000 | $188,000 | $215,000 |
| Customer receipts | $120,000 | $95,000 | $140,000 | $110,000 |
| Payroll and taxes | ($80,000) | $0 | ($80,000) | $0 |
| Supplier payments | ($45,000) | ($125,000) | ($25,000) | ($70,000) |
| Rent and fixed costs | ($9,000) | ($18,000) | ($8,000) | ($12,000) |
| **Net cash flow** | **($14,000)** | **($48,000)** | **$27,000** | **$28,000** |
| **Closing cash** | **$236,000** | **$188,000** | **$215,000** | **$243,000** |

If your minimum is $200,000, week 2 needs attention now: delay a supplier payment, accelerate collections or plan a short credit-line draw.

## The drivers that matter

- **Days sales outstanding (DSO):** how long customers take to pay. A few extra days across a large receivables balance can change your cash position materially.
- **Days payable outstanding (DPO):** how long you take to pay suppliers, within agreed terms.
- **Inventory days:** cash tied up in stock.
- **Payroll timing:** biweekly or semimonthly cycles create uneven weeks.
- **Seasonality and large one-off payments:** annual insurance, tax payments, bonuses and capital purchases.

## Common mistakes

- **Starting from the GL instead of the bank.** The forecast must start from real cash.
- **Assuming customers pay on terms.** Use actual payment history.
- **Forgetting irregular payments** such as quarterly estimated taxes, annual renewals and bonuses.
- **Never checking accuracy.** Compare forecast with actual weekly and adjust the assumptions that missed.
- **Keeping it in one person's spreadsheet** with no version control.

## Tools: from spreadsheets to software

Spreadsheets work for many businesses. As volume grows, the forecast becomes more accurate when it pulls open receivables, payables and bank balances directly from your financial system. Mid-market systems such as Sage Intacct include cash management in their core financials, and many companies add a planning or treasury tool on top. Whatever you use, the forecast is only as good as the speed and accuracy of your [month-end close](/guides/month-end-close-checklist) and your [accounts payable data](/guides/accounts-payable-automation).
`,
    faqs: [
      { q: "What is a 13-week cash flow forecast?", a: "A rolling weekly forecast of cash receipts, payments and ending cash for the next 13 weeks, built with the direct method and updated every week." },
      { q: "What's the difference between a cash flow forecast and a cash flow statement?", a: "A cash flow statement reports what happened in a past period. A forecast projects what will happen, so you can act before a shortfall." },
      { q: "Should I use the direct or indirect method?", a: "Use the direct method for short-term liquidity (up to about 13 weeks) and the indirect method for longer-range plans tied to your budget." },
      { q: "How often should a cash flow forecast be updated?", a: "Weekly for a 13-week forecast, and monthly for longer-range forecasts, comparing forecast with actual each time." },
      { q: "What causes cash flow forecasts to be wrong?", a: "Assuming customers pay on terms, missing irregular payments, starting from book balances instead of bank balances, and not reviewing forecast against actual." },
    ],
    sources: [SRC.intacct],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "manufacturing-accounting-erp-software",
    title: "Accounting and ERP Software for Manufacturers: How to Choose (2026 US Guide)",
    metaTitle: "Manufacturing ERP & Accounting Software (2026)",
    metaDescription: "Compare accounting and ERP software for US manufacturers: Sage X3, Acumatica, Business Central, NetSuite, Odoo, Sage 100 and Sage Intacct, with dated pricing.",
    dek: "Manufacturers need more than a general ledger: bills of materials, work orders, inventory costing and often lot traceability. Here's what to look for, when QuickBooks is still enough, and which systems fit which kind of manufacturer.",
    keywords: ["accounting software for manufacturing", "manufacturing erp software", "best erp for manufacturing", "manufacturing accounting software", "erp for small manufacturers", "mrp software"],
    topic: "erp",
    category: "erp-software",
    market: "US",
    image: images.warehouseAisle,
    readMinutes: 11,
    published: D,
    updated: D,
    related: ["sage-x3", "acumatica", "dynamics-365-business-central", "netsuite", "odoo", "sage-100", "sage-intacct", "sap-business-one", "quickbooks-enterprise"],
    relatedGuides: ["erp-vs-accounting-software", "erp-pricing-small-midsize-business", "outgrowing-quickbooks"],
    keyTakeaways: [
      "Manufacturers need bills of materials, work orders, inventory costing and purchasing tied to the general ledger, and process manufacturers usually need lot traceability.",
      "QuickBooks Enterprise can work for light assembly; multi-level BOMs, MRP, multiple sites or traceability point to an ERP.",
      "Sage X3 fits process and multi-site manufacturers with traceability needs; Acumatica, Business Central and SAP Business One suit many discrete and light manufacturers.",
      "Sage Intacct suits finance-led manufacturers through its Distribution and Manufacturing Operations add-on; NetSuite suits product companies that want finance, inventory and orders in one suite.",
      "Most manufacturing ERPs are quote-priced and partner-implemented, so compare total cost and partner experience, not just license price.",
    ],
    body: `
## What manufacturers need from software

General accounting software tracks money. Manufacturing software also has to track **what you make, from what, and what it really cost**. Look for:

- **Bills of materials (BOMs):** single- and multi-level, with versions.
- **Work orders and routings:** the steps, work centers and labor for each product.
- **Material requirements planning (MRP):** what to buy or make, and when, based on demand and stock.
- **Inventory costing:** standard, average or FIFO costing, with variances posted to the GL.
- **Lot and serial traceability:** essential for food, beverage, chemicals, pharmaceuticals and regulated products.
- **Purchasing and receiving** with three-way matching.
- **Job costing** for make-to-order and engineer-to-order work.
- **Multi-site and multi-entity** support if you run several plants or companies.

## Discrete vs. process manufacturing

| | Discrete manufacturing | Process manufacturing |
|---|---|---|
| What you make | Countable units assembled from parts (machinery, electronics, furniture) | Products made from formulas or recipes (food, beverages, chemicals, cosmetics) |
| Key structure | Bills of materials and routings | Formulas, batches, potency and yields |
| Traceability | Serial numbers | Lot and batch genealogy |
| Typical fit | Acumatica, Business Central, SAP Business One, NetSuite, Odoo | Sage X3 and other process-capable ERPs |

## When accounting software is still enough

If you do light assembly from a single location, with simple BOMs and no traceability requirements, upgraded accounting software can work. QuickBooks Desktop Enterprise has a manufacturing and wholesale industry edition with stronger inventory than QuickBooks Online; its Platinum plan started at **$2,717 per year for one user** when we checked Intuit's US pricing on November 29, 2026.

You've likely outgrown it if you need multi-level BOMs, MRP, multiple warehouses or plants, lot traceability, more users or multi-entity reporting. Our [ERP vs. accounting software guide](/guides/erp-vs-accounting-software) covers the tipping points.

## Shortlist by manufacturer type

| System | Best fit | Manufacturing scope | Pricing (US) |
|---|---|---|---|
| **Sage X3** | Process and discrete manufacturers, multi-site, traceability and quality requirements | Manufacturing planning, advanced warehouse management, batch genealogy, lot and serial traceability, quality control | Quote |
| **Acumatica** | Growing discrete manufacturers and distributors that want unlimited users | Manufacturing Edition; priced by modules and resources, not users | Quote |
| **Microsoft Dynamics 365 Business Central** | Microsoft-centric light and discrete manufacturers | Production orders, BOMs and capacity planning on the Premium plan | Essentials $80 and Premium $110 per user per month, billed annually (checked November 28, 2026) |
| **Oracle NetSuite** | Product companies that want finance, inventory and orders in one cloud suite | Multi-location inventory, demand planning and warehouse management; confirm manufacturing scope in your quote | Quote |
| **Odoo** | Cost-conscious small and mid-sized manufacturers | MRP app with BOMs, work orders, work centers, quality and maintenance | Standard $31.10 and Custom $61.00 per user per month, billed yearly (checked November 29, 2026) |
| **SAP Business One** | Distributors, light manufacturers and subsidiaries of SAP-run groups | Production orders, BOMs and MRP | Quote |
| **Sage 100** | Single-entity US distributors and light manufacturers that want on-premises or hosted control | Production work tickets, inventory with batch traceability and built-in US payroll | Quote |
| **Sage Intacct** | Finance-led, multi-entity manufacturers | Distribution and Manufacturing Operations add-on: work orders, routings, backflushing and multi-level MRP | Quote; operations is an add-on |
| **QuickBooks Desktop Enterprise** | Light assembly from one location | Manufacturing and wholesale edition with advanced inventory on Platinum | From $2,717 per year for one user (checked November 29, 2026) |

Prices change; confirm them with each vendor. Read our full reviews of [Sage X3](/reviews/sage-x3), [Acumatica](/reviews/acumatica), [Business Central](/reviews/dynamics-365-business-central), [NetSuite](/reviews/netsuite), [Odoo](/reviews/odoo), [SAP Business One](/reviews/sap-business-one), [Sage 100](/reviews/sage-100) and [Sage Intacct](/reviews/sage-intacct).

## How to choose

1. **Start with your manufacturing type.** Process manufacturers should prioritize formulas, batches and lot genealogy; discrete manufacturers should prioritize BOMs, routings and MRP.
2. **List your must-have traceability and quality requirements**, including any customer or regulatory audits you face.
3. **Decide where finance sits.** If consolidation and reporting across entities is the hardest problem, a finance-first system such as Sage Intacct (with its operations add-on) may fit better than an operations-first ERP.
4. **Count users realistically.** Shop-floor and warehouse staff can make per-user pricing expensive; Acumatica's resource-based pricing is one alternative.
5. **Check integrations** with shop-floor systems, EDI, e-commerce, shipping and payroll.
6. **Evaluate the implementation partner as carefully as the software.** Ask for references from manufacturers like you, a fixed-scope proposal and a realistic timeline.
7. **Compare total cost over five years**: licenses, implementation, integrations, training and support. Our [ERP pricing guide](/guides/erp-pricing-small-midsize-business) explains typical cost components.

## Questions to ask in every demo

- Show a multi-level BOM change flowing through to MRP and purchasing.
- Show how actual material and labor costs post to the GL, and how variances are reported.
- Trace a finished lot back to its raw material lots, and forward to the customers who received it.
- Show a month-end close for a plant, including inventory valuation and work-in-process.
- Show how a second plant or legal entity is added and consolidated.
`,
    faqs: [
      { q: "What is the best accounting software for manufacturing?", a: "It depends on the type of manufacturing. Process manufacturers with traceability needs often shortlist Sage X3; discrete and light manufacturers often compare Acumatica, Business Central, SAP Business One and NetSuite; finance-led, multi-entity manufacturers look at Sage Intacct with its operations add-on." },
      { q: "Can QuickBooks handle manufacturing?", a: "For light assembly from one location, QuickBooks Desktop Enterprise's manufacturing and wholesale edition can work. Multi-level BOMs, MRP, multiple plants or lot traceability usually require an ERP." },
      { q: "What's the difference between MRP and ERP?", a: "MRP (material requirements planning) plans what materials to buy or make and when. ERP covers MRP plus finance, purchasing, sales, inventory and often HR in one system." },
      { q: "Does Sage Intacct support manufacturing?", a: "Yes, through the Distribution and Manufacturing Operations add-on, which covers work orders, routings, backflushing and multi-level MRP. Process manufacturers needing batch genealogy across many sites should also look at Sage X3." },
      { q: "How much does manufacturing ERP cost?", a: "Most manufacturing ERPs are quote-priced. Business Central publishes per-user prices ($80 Essentials, $110 Premium per user per month, checked November 2026), and Odoo publishes per-user plans. Implementation usually adds significantly to the first-year cost." },
    ],
    sources: [SRC.x3, SRC.acumatica, SRC.bc, SRC.netsuite, SRC.odoo, SRC.b1, SRC.s100, SRC.intacctOps, SRC.qbe],
  },
  // ─────────────────────────────────────────────────────────────────────────────
  // December 2026 additions from the keyword map (Phase 4). Prices come from the product records
  // and carry their check dates; Sage feature claims are attributed to Sage's own pages.
  {
    slug: "sage-vs-quickbooks",
    title: "Sage vs QuickBooks (2026): Every Product Matchup for US and Canadian Businesses",
    metaTitle: "Sage vs QuickBooks 2026: Which Is Better for You?",
    metaDescription: "Sage vs QuickBooks, product by product: Sage Accounting, Sage 50 and Sage Intacct against QuickBooks Online, Enterprise and Payroll, with dated prices.",
    dek: "\"Sage vs QuickBooks\" isn't one comparison. Both brands sell a ladder of products, from small-business bookkeeping to mid-market financials. Here's which Sage product lines up against which QuickBooks product, and which wins for each kind of business.",
    keywords: ["sage vs quickbooks", "sage or quickbooks", "sage 50 vs quickbooks", "sage intacct vs quickbooks", "sage accounting vs quickbooks online", "quickbooks vs sage"],
    topic: "sage",
    category: "accounting-software",
    market: "ALL",
    image: images.laptopTable,
    readMinutes: 10,
    published: "2026-12-02",
    updated: "2026-12-02",
    related: ["quickbooks-online", "sage-50", "sage-intacct", "sage-accounting", "quickbooks-enterprise", "sage-100", "quickbooks-payroll", "sage-payroll"],
    relatedGuides: ["sage-50-pricing", "sage-intacct-pricing", "outgrowing-quickbooks"],
    keyTakeaways: [
      "Sage and QuickBooks each sell several products; compare the right pair for your size, not the brands.",
      "For most US small businesses, QuickBooks Online is the easier default; Sage 50 wins when you need desktop-grade inventory and job costing.",
      "In Canada, Sage Accounting's Standard plan includes unlimited users for $50 CAD per month, against $110 CAD for QuickBooks Online Plus with 5 users (checked November 28, 2026).",
      "For growing, multi-entity companies, Sage Intacct goes well beyond QuickBooks Online Advanced; it's quote-priced and partner-implemented.",
      "Sage offers free data migration from most QuickBooks versions into Sage 50.",
    ],
    body: `
## The short answer

| Your business | Sage option | QuickBooks option | Our pick |
|---|---|---|---|
| Canadian small business, simple bookkeeping | Sage Accounting | QuickBooks Online | Sage Accounting for unlimited users and bilingual GST/HST; QuickBooks for ecosystem |
| US small business, general bookkeeping | Sage 50 | QuickBooks Online | QuickBooks Online for most |
| Inventory or job costing, desktop-grade depth | Sage 50 Premium or Quantum | QuickBooks Desktop Enterprise | Close; depends on industry edition |
| Growing or multi-entity company | Sage Intacct | QuickBooks Online Advanced | Sage Intacct |
| Distributor or light manufacturer (US) | Sage 100 | QuickBooks Desktop Enterprise | Sage 100 if you've outgrown QuickBooks |
| Contractor | Sage 100 Contractor or Sage Intacct Construction | QuickBooks Desktop Enterprise (contractor edition) | Sage, once job costing gets complex |
| Payroll in Canada | Sage Payroll | QuickBooks Payroll | Depends on your accounting system |

Our overall scores: QuickBooks Online 82, Sage Accounting 77, Sage 50 75, Sage Intacct 86, QuickBooks Desktop Enterprise 76, Sage 100 75.

## Small businesses in the US: Sage 50 vs QuickBooks Online

QuickBooks Online is the default for most US small businesses: it's cloud-native, easy to learn, and almost every bookkeeper knows it. Its US plans run from **$38 per month** (Simple Start, 1 user) to **$340 per month** (Advanced, 25 users) on monthly billing.

Sage 50 is a desktop-first product with cloud features, built for product and project businesses that need inventory and job costing. US pricing starts at **$132.17 per month** on monthly billing, or **$1,448 per year** billed annually, for Pro Accounting with one user. Premium and Quantum add users, multiple companies and deeper job costing.

**Choose Sage 50** if you need FIFO or LIFO inventory, assemblies or job costing by phase and cost level, and prefer installed software. **Choose QuickBooks Online** if you want cloud access everywhere, the biggest app ecosystem and the simplest setup. See our full [QuickBooks Online vs Sage 50 comparison](/compare/quickbooks-online-vs-sage-50) and [Sage 50 pricing guide](/guides/sage-50-pricing).

## Small businesses in Canada: Sage Accounting vs QuickBooks Online

Sage Accounting is sold in Canada and is built for simple, accurate sales-tax bookkeeping in English or French. Its **Standard plan is $50 CAD per month with unlimited users**; Start is $23 CAD and Plus is $72 CAD. QuickBooks Online Canada runs from **$30 CAD** (EasyStart, 1 user) to **$110 CAD** for Plus (5 users) and **$220 CAD** for Advanced. Prices were checked on November 28, 2026.

If several people need access, Sage Accounting is usually cheaper. If you depend on QuickBooks-only apps or your accountant works mainly in QuickBooks, that ecosystem can outweigh the price difference. Compare them in detail in [QuickBooks Online vs Sage Accounting](/compare/quickbooks-online-vs-sage-accounting).

## Growing and mid-sized companies: Sage Intacct vs QuickBooks

This is where the two brands diverge most. QuickBooks Online Advanced is a capable small-business ledger with 25 users; each company is a separate subscription. **Sage Intacct** is cloud financial management for mid-sized and multi-entity organizations, with dimensional reporting, automated multi-entity consolidation and AI agents for close and AP. Sage Intacct is quote-priced and implemented by partners; our [Sage Intacct pricing guide](/guides/sage-intacct-pricing) explains what drives the cost.

Move from QuickBooks to Sage Intacct when you run several entities, consolidate in spreadsheets, or your close takes more than a week. Read [QuickBooks Online vs Sage Intacct](/compare/quickbooks-online-vs-sage-intacct) and our [migration guide](/guides/quickbooks-to-sage-intacct-migration).

## Industry needs: distribution, manufacturing and construction

- **QuickBooks Desktop Enterprise** is Intuit's most capable desktop product, with industry editions and advanced inventory. US pricing runs from **$2,210 per year** (Gold) to **$2,717** (Platinum) and **$5,363** (Diamond), checked November 29, 2026.
- **Sage 100** is a modular ERP for single-entity US distributors and manufacturers, with built-in US payroll and batch traceability. It's quote-priced.
- **Contractors** can compare QuickBooks Enterprise's contractor edition with [Sage 100 Contractor](/reviews/sage-100-contractor), which includes certified payroll, AIA billing and lien waivers, or with [Sage Intacct Construction](/reviews/sage-intacct-construction) for cloud-based, multi-entity contractors.

## Payroll

- **US:** QuickBooks Payroll's Workforce Payroll plan costs **$50 per month plus $7 per employee** (checked November 29, 2026) and works inside QuickBooks Online. Sage 50 offers payroll as an extra, priced by employee count. Sage Intacct customers connect a payroll provider.
- **Canada:** Sage Payroll's Essentials plan costs **$20 CAD per month plus $4.50 CAD per employee** (checked November 28, 2026), with CRA-compliant T4s and remittances. QuickBooks Payroll is also available in Canada for QuickBooks Online users.

## Switching between them

Sage migrates data from most QuickBooks versions into Sage 50 for free, and Sage support can do the import. Sage Accounting in Canada offers MoveMyBooks to bring two years of transactions across at Sage's expense. Moving from QuickBooks to Sage Intacct is a partner-led project; plan to clean up your chart of accounts on the way.

## Bottom line

For very small US businesses, QuickBooks Online is hard to beat. Sage wins in three situations: **Canadian small businesses that need unlimited users** (Sage Accounting), **desktop-grade inventory and job costing** (Sage 50 or Sage 100), and **growing, multi-entity companies** (Sage Intacct).
`,
    faqs: [
      { q: "Is Sage better than QuickBooks?", a: "It depends on the product and your size. QuickBooks Online suits most small US businesses. Sage Accounting is often better value for Canadian teams with several users, Sage 50 suits desktop inventory and job costing, and Sage Intacct is the stronger choice for growing, multi-entity companies." },
      { q: "Is Sage cheaper than QuickBooks?", a: "In Canada, Sage Accounting Standard is $50 CAD per month with unlimited users versus $110 CAD for QuickBooks Online Plus with 5 users. In the US, Sage 50 starts at $132.17 per month against $38 for QuickBooks Online Simple Start (all checked November 2026)." },
      { q: "Can I move from QuickBooks to Sage?", a: "Yes. Sage migrates data from most QuickBooks versions into Sage 50 for free. Moving to Sage Intacct is a partner-led implementation." },
      { q: "What is the Sage equivalent of QuickBooks Online?", a: "In Canada, Sage Accounting. In the US, Sage's closest small-business product is Sage 50, which is desktop-first with cloud features." },
      { q: "When should I move from QuickBooks to Sage Intacct?", a: "When you run several entities, consolidate in spreadsheets, need reporting by department, location or project without adding accounts, or your month-end close takes more than a week." },
    ],
    sources: [
      { label: "Sage 50 pricing (Sage US)", url: "https://www.sage.com/en-us/products/sage-50/pricing/" },
      { label: "Sage Accounting pricing (Sage Canada)", url: "https://www.sage.com/en-ca/sage-business-cloud/accounting/pricing/" },
      { label: "Sage Payroll pricing (Sage Canada)", url: "https://www.sage.com/en-ca/sage-business-cloud/payroll/pricing/" },
      { label: "QuickBooks Online pricing (Intuit US)", url: "https://quickbooks.intuit.com/pricing/" },
      SRC.qbe,
      SRC.intacct,
      SRC.s100,
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "sage-intacct-for-nonprofits",
    title: "Sage Intacct for Nonprofits: Features, Fit and Alternatives (2026)",
    metaTitle: "Sage Intacct for Nonprofits: Features & Fit (2026)",
    metaDescription: "How Sage Intacct works for nonprofits: grant tracking, ASU 2018-08 revenue, dimensions for funds and programs, who it fits and the alternatives to compare.",
    dek: "Sage Intacct is one of the most common upgrades for nonprofits that have outgrown QuickBooks. Here's what it does for grants, restrictions and board reporting, who it fits, and when a smaller or more specialized system is the better choice.",
    keywords: ["sage intacct for nonprofits", "sage intacct nonprofit", "sage intacct fund accounting", "nonprofit accounting software", "sage intacct grant management", "sage intacct vs blackbaud"],
    topic: "sage",
    category: "nonprofit-accounting-software",
    market: "ALL",
    image: images.volunteers,
    readMinutes: 9,
    published: "2026-12-02",
    updated: "2026-12-02",
    related: ["sage-intacct", "blackbaud-financial-edge-nxt", "mip-fund-accounting", "aplos", "quickbooks-online", "xero"],
    relatedGuides: ["nonprofit-accounting-software-guide", "sage-intacct-pricing", "sage-intacct-implementation-guide"],
    keyTakeaways: [
      "Sage lists grant tracking and billing, nonprofit revenue recognition for ASU 2018-08 and ASC 606, a digital board book and fundraising powered by DonorPerfect for Intacct.",
      "Dimensions let you report by fund, grant, program and location without building a separate account for each.",
      "It fits nonprofits with several grants, programs or affiliated entities; very small nonprofits and churches often do better with Aplos or QuickBooks Online.",
      "Sage Intacct is quote-priced and partner-implemented, so budget for implementation as well as subscription.",
    ],
    body: `
## Is Sage Intacct a good fit for nonprofits?

Sage Intacct is cloud financial management software for mid-sized organizations, and nonprofits are one of its largest markets. It tops our nonprofit accounting rankings with a score of 86, ahead of QuickBooks Online (82), Xero (81), Aplos (80), MIP Accounting (76) and Blackbaud Financial Edge NXT (75). It's a strong fit when you manage **several grants, programs, locations or affiliated entities** and your reporting has outgrown spreadsheets.

## Nonprofit features, as Sage lists them

According to Sage, Intacct's nonprofit capabilities include:

- **Grant tracking and billing**, to improve delivery, reimbursement, reporting and audit of grant awards.
- **Nonprofit revenue recognition**, to streamline ASU 2018-08 and ASC 606 compliance.
- A **nonprofit digital board book** for real-time insight into mission impact.
- **Sage Intacct Fundraising powered by DonorPerfect** for donor management.
- **Sage Intacct Lending Management** for organizations that run lending programs.
- **Sage Intacct + FACTS for education** for K-12 private, faith-based and charter schools.
- The **Sage NFP Benchmarking Agent** (2026 R4, US) for benchmarking against peer organizations.

Sage also cites G2 rankings that put Intacct first in customer satisfaction for nonprofit accounting software.

## How dimensions replace fund-account sprawl

Traditional fund accounting often multiplies the chart of accounts: one set of accounts per fund, grant or program. Sage Intacct uses **dimensions** instead. You keep one lean chart of accounts and tag each transaction with attributes such as fund, grant, program, location, department or project. Reports then slice by any combination, for example:

- spending by **program, management and general, and fundraising** for your statement of functional expenses;
- grant-by-grant budget-to-actual for funders;
- results by location or affiliated entity, consolidated for the board.

Our [chart of accounts guide](/guides/chart-of-accounts-guide) explains why fewer accounts plus dimensions scales better.

## Restrictions, grants and ASU 2018-08

Nonprofits must track donor restrictions and decide whether grants are contributions or exchange transactions under ASU 2018-08. Sage positions Intacct's nonprofit revenue recognition as a way to streamline that work. In practice, confirm in a demo how the system:

1. records conditional and unconditional contributions;
2. releases net assets from restriction when conditions are met;
3. handles multi-year pledges;
4. bills reimbursable grants and tracks drawdowns.

## Who should choose something else

- **Small nonprofits and churches** with one or two funds and a part-time bookkeeper: [Aplos](/reviews/aplos) is purpose-built and much simpler; [QuickBooks Online](/reviews/quickbooks-online) works if your accountant already uses it.
- **Organizations already on Blackbaud Raiser's Edge**: [Blackbaud Financial Edge NXT](/reviews/blackbaud-financial-edge-nxt) keeps fundraising and finance in one vendor.
- **Grant-funded and public-sector organizations** with complex federal awards: compare [MIP Accounting](/reviews/mip-fund-accounting). See our [MIP vs Sage Intacct comparison](/compare/mip-fund-accounting-vs-sage-intacct).

## Pricing and implementation

Sage Intacct doesn't publish prices. Your quote depends on modules, entities and users, and implementation is delivered by Sage partners. Read our [Sage Intacct pricing guide](/guides/sage-intacct-pricing) and [implementation guide](/guides/sage-intacct-implementation-guide) to budget realistically, and ask partners for nonprofit references of a similar size.

## Questions to ask in a demo

1. Show a grant from award to final report, including billing and drawdowns.
2. Show the release of a restricted gift and its effect on net assets.
3. Produce a statement of functional expenses directly from the system.
4. Show the board book and how it's refreshed.
5. Show how donor data flows from your CRM into the general ledger.
6. Explain the cost of each module we'd need, and the renewal terms.

For the full category, read our [nonprofit accounting software guide](/guides/nonprofit-accounting-software-guide) and [rankings](/nonprofit-accounting-software).
`,
    faqs: [
      { q: "Is Sage Intacct good for nonprofits?", a: "Yes, especially for nonprofits with several grants, programs or entities. Sage lists grant tracking and billing, nonprofit revenue recognition, a digital board book and fundraising powered by DonorPerfect. It tops our nonprofit rankings with a score of 86." },
      { q: "Does Sage Intacct do fund accounting?", a: "Yes. It tracks funds, grants and programs through dimensions rather than separate account sets, so you can report by any combination while keeping the chart of accounts short." },
      { q: "How much does Sage Intacct cost for a nonprofit?", a: "Sage Intacct is quote-priced based on modules, entities and users, plus partner implementation. Our Sage Intacct pricing guide explains the cost drivers." },
      { q: "What are the alternatives to Sage Intacct for nonprofits?", a: "Aplos and QuickBooks Online for small organizations, Blackbaud Financial Edge NXT for Raiser's Edge users, and MIP Accounting for grant-funded and public-sector organizations." },
      { q: "Does Sage Intacct support ASU 2018-08?", a: "Sage says Intacct's nonprofit revenue recognition streamlines ASU 2018-08 and ASC 606 compliance. Confirm how it handles conditional contributions and releases from restriction in a demo." },
    ],
    sources: [
      { label: "Sage Intacct extended capabilities (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/product-capabilities/extended-capabilities/" },
      SRC.intacct,
      { label: "Sage Intacct 2026 Release 4 notes", url: "https://www.intacct.com/ia/docs/en_US/releasenotes/2026/2026_Release_4/2026-R4-home.htm" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "job-costing-software",
    title: "Job Costing Software: How It Works and the Best Options for Contractors (2026)",
    metaTitle: "Job Costing Software for Contractors: 2026 Guide",
    metaDescription: "How job costing software works, the features contractors need (cost codes, committed costs, WIP, certified payroll) and the best options by contractor size.",
    dek: "Job costing tells you whether each project is making money while there's still time to fix it. Here's what good job costing software does, and which systems fit small, growing and large contractors.",
    keywords: ["job costing software", "construction job costing software", "job cost accounting software", "job costing for contractors", "best job costing software", "construction cost tracking software"],
    topic: "industry",
    category: "construction-accounting-software",
    market: "US",
    image: images.constructionTablet,
    readMinutes: 10,
    published: "2026-12-02",
    updated: "2026-12-02",
    related: ["sage-intacct-construction", "sage-100-contractor", "foundation-software", "viewpoint-spectrum", "sage-300-cre", "quickbooks-enterprise", "acumatica"],
    relatedGuides: ["construction-wip-report-guide", "construction-accounting-software-pricing", "outgrowing-quickbooks"],
    keyTakeaways: [
      "Job costing tracks budget, committed costs and actual costs for every job, by cost code, in real time.",
      "Contractors should look for cost codes, committed costs, change orders, AIA billing, WIP reporting and, for public work, certified payroll.",
      "QuickBooks Desktop Enterprise works for smaller contractors; Sage 100 Contractor, Foundation and Trimble Spectrum suit growing firms; Sage Intacct Construction and Sage 300 CRE suit larger or multi-entity contractors.",
      "Most construction systems are quote-priced, so compare total cost including implementation and payroll setup.",
    ],
    body: `
## What is job costing?

**Job costing** assigns every cost to the job that caused it, so you can compare what a project is costing against what you estimated, and against what you've billed. Unlike general accounting, which tells you whether the company made money last month, job costing tells you which jobs are making or losing money **now**.

## How job costing software works

1. **Set up the job** with a budget broken down by **cost codes** (for example site work, concrete, electrical) and **cost types** (labor, materials, equipment, subcontracts, other).
2. **Record commitments**: purchase orders and subcontracts reduce the remaining budget as soon as they're issued, before the invoice arrives.
3. **Capture actual costs**: timesheets, payroll burden, material invoices, equipment usage and subcontractor billings post to the job and cost code.
4. **Manage change orders** so budgets and contract values update together.
5. **Bill the customer**, often on AIA forms with retainage.
6. **Report**: budget vs. committed vs. actual by cost code, cost to complete, projected margin, and the WIP schedule. Our [WIP report guide](/guides/construction-wip-report-guide) explains over- and under-billing.

## Features to look for

| Feature | Why it matters |
|---|---|
| Cost codes and cost types | Compare estimate to actual at the level you estimate |
| Committed costs | See overruns before invoices arrive |
| Change order management | Keep budgets and contract values in sync |
| AIA billing and retainage | Bill the way owners and GCs require |
| WIP and percentage-of-completion reporting | Recognize revenue correctly and satisfy sureties and lenders |
| Certified and union payroll | Required for prevailing-wage and union work |
| Equipment costing | Charge equipment usage to jobs |
| Field time and mobile access | Capture labor where it happens |
| Integrations | Estimating, project management and document control |

## Job costing software by contractor size

| System | Best fit | Job costing highlights | Pricing (US) |
|---|---|---|---|
| **QuickBooks Desktop Enterprise** (contractor edition) | Smaller contractors that want to stay in QuickBooks | Job costing and industry reports in a desktop product | Platinum from $2,717/year for 1 user (checked November 29, 2026) |
| **Sage 100 Contractor** | Small and mid-sized contractors that also run service work | Certified payroll, AIA billing, lien waivers and integrated estimating in one package | Quote |
| **Foundation Software** | US specialty and general contractors with heavy payroll requirements (10–500 employees) | Certified and union payroll; construction-specific support | Quote |
| **Trimble Viewpoint Spectrum** | Mid-sized US general, specialty and service contractors (25–500 employees) | Job cost and construction accounting with payroll, HR and service built in | Quote |
| **Sage Intacct Construction** | Growing and mid-sized contractors moving to the cloud, including multi-entity groups | Real-time actual and committed job costs, AIA billing for fixed-price, T&M and cost-plus | Quote; Sage Construction Essentials is a packaged option for smaller contractors |
| **Sage 300 Construction and Real Estate** | Established contractors, developers and property managers | Construction, service operations and property management in one system | Quote |
| **Acumatica Construction Edition** | Contractors that want unlimited users on a cloud ERP | Industry edition with construction accounting | Quote |

Our overall scores: Sage Intacct Construction 83, Acumatica 82, Foundation 80, Trimble Spectrum 79, Sage 300 CRE 77, Sage 100 Contractor 76, QuickBooks Desktop Enterprise 76. See our [construction accounting software rankings](/construction-accounting-software).

## How to choose

1. **Start with payroll.** If you do certified, prevailing-wage or union work, shortlist systems with that payroll built in (Foundation, Sage 100 Contractor, Spectrum) or plan the integration.
2. **Decide on cloud vs. installed.** Sage Intacct Construction and Acumatica are cloud; Sage 100 Contractor and Sage 300 CRE are installed or hosted.
3. **Count entities and users.** Multi-entity contractors benefit from Sage Intacct Construction's consolidation; firms with many field users should look at Acumatica's unlimited-user pricing.
4. **Check your service business.** If service and maintenance work matter, look at Sage 100 Contractor, Sage 300 CRE or Spectrum's service capabilities.
5. **Get a fixed implementation plan** covering cost codes, open jobs, WIP history and payroll. Our [construction software pricing guide](/guides/construction-accounting-software-pricing) explains typical cost components.

## Common job costing mistakes

- **Cost codes that don't match the estimate**, so estimate-to-actual comparisons are meaningless.
- **Ignoring committed costs**, so overruns appear only when invoices arrive.
- **Booking labor without burden** (payroll taxes, insurance, benefits), which understates job cost.
- **Updating budgets without change orders**, which hides the original variance.
- **Running WIP once a year** instead of monthly.
`,
    faqs: [
      { q: "What is job costing software?", a: "Software that tracks budgets, committed costs and actual costs for each job, by cost code, so contractors can see project profitability in real time." },
      { q: "What is the best job costing software for small contractors?", a: "QuickBooks Desktop Enterprise's contractor edition works for many smaller contractors. As job costing, payroll and service needs grow, compare Sage 100 Contractor, Foundation and Trimble Spectrum." },
      { q: "What is the difference between committed and actual costs?", a: "Committed costs are amounts you've agreed to spend through purchase orders and subcontracts. Actual costs are amounts already incurred and recorded. Tracking both shows overruns earlier." },
      { q: "Does QuickBooks do job costing?", a: "Yes, at a basic level, and QuickBooks Desktop Enterprise adds deeper job costing and contractor reports. Growing contractors often move to construction-specific systems for committed costs, certified payroll and WIP." },
      { q: "Is Sage Intacct Construction good for job costing?", a: "Yes. Sage lists real-time actual and committed job costs and AIA billing for fixed-price, time-and-materials and cost-plus contracts. It suits growing, cloud-first and multi-entity contractors." },
    ],
    sources: [
      { label: "Sage Intacct Construction (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/product-capabilities/extended-capabilities/construction/" },
      { label: "Sage 100 Contractor (Sage US)", url: "https://www.sage.com/en-us/products/sage-100-contractor/" },
      { label: "Sage 300 Construction and Real Estate (Sage US)", url: "https://www.sage.com/en-us/products/sage-300-construction-and-real-estate/" },
      { label: "Foundation Software", url: "https://www.foundationsoft.com/" },
      SRC.qbe,
      SRC.acumatica,
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "best-erp-for-small-business",
    title: "Best ERP for Small Business (2026): 8 Options Compared With Real Pricing",
    metaTitle: "Best ERP for Small Business 2026: Options & Pricing",
    metaDescription: "The best ERP for small businesses in 2026: Odoo, Business Central, Acumatica, NetSuite, SAP Business One, Sage 100, Sage Intacct and QuickBooks Enterprise.",
    dek: "Small businesses usually reach for ERP when inventory, orders or multiple entities outgrow their accounting software. Here are the eight systems we'd shortlist, who each fits and what they cost, with published prices where vendors share them.",
    keywords: ["best erp for small business", "erp for small business", "small business erp software", "erp software for small business", "affordable erp", "cloud erp for small business"],
    topic: "erp",
    category: "erp-software",
    market: "ALL",
    image: images.smallTeam,
    readMinutes: 11,
    published: "2026-12-02",
    updated: "2026-12-02",
    related: ["odoo", "dynamics-365-business-central", "acumatica", "netsuite", "sap-business-one", "sage-100", "sage-intacct", "quickbooks-enterprise"],
    relatedGuides: ["erp-vs-accounting-software", "erp-pricing-small-midsize-business", "manufacturing-accounting-erp-software"],
    keyTakeaways: [
      "You need ERP when inventory, orders, purchasing and finance must work from one database, not when you simply want better accounting.",
      "Odoo and Business Central publish per-user prices; Acumatica, NetSuite, SAP Business One, Sage 100 and Sage Intacct are quoted.",
      "Odoo Standard costs $31.10 and Business Central Essentials $80 per user per month, billed annually (checked November 2026).",
      "Implementation often costs as much as the first year of licenses; budget for it and choose the partner carefully.",
    ],
    body: `
## Do you need ERP?

Accounting software records transactions. **ERP** (enterprise resource planning) runs the business around them: inventory, purchasing, sales orders, fulfillment, often manufacturing, all sharing one database with finance. A small business usually needs ERP when:

- inventory sits in more than one location, or you assemble or manufacture products;
- orders, purchasing and accounting are re-keyed between systems;
- you run more than one legal entity;
- you've hit your accounting software's user or performance limits.

If your main problem is reporting, consolidation or the month-end close, you may need stronger **financial** software rather than full ERP. Our [ERP vs accounting software guide](/guides/erp-vs-accounting-software) explains the difference.

## The shortlist

| System | Best for | Company size | Pricing (US) |
|---|---|---|---|
| **Odoo** | Cost-conscious companies that want one low-cost suite | 5–500 employees | One App Free; Standard $31.10 and Custom $61.00 per user/month billed yearly (checked November 29, 2026) |
| **Microsoft Dynamics 365 Business Central** | Microsoft-centric companies that want published per-user pricing | Small and mid-sized | Essentials $80 and Premium $110 per user/month, billed annually (checked November 28, 2026) |
| **Acumatica** | Distributors, manufacturers and contractors with many occasional users | 20–1,000 employees | Quote; unlimited users, priced by modules and resources |
| **Oracle NetSuite** | Product companies that want finance, inventory and orders in one suite | 20–2,000+ employees | Quote: annual license, users and modules |
| **SAP Business One** | Distributors, light manufacturers and subsidiaries of SAP-run groups | About 10–500 employees | Quote |
| **Sage 100** | Single-entity US distributors and manufacturers that want on-premises or hosted control | Small and mid-sized | Quote |
| **Sage Intacct** | Finance-led and multi-entity companies (ERP-style operations through an add-on) | Growing and mid-sized | Quote |
| **QuickBooks Desktop Enterprise** | A bridge for QuickBooks users who need more inventory and users | 5–200 employees | Gold from $2,210/year for 1 user (checked November 29, 2026) |

Our overall scores: Sage Intacct 86, Acumatica 82, Business Central 82, NetSuite 81, Odoo 79, SAP Business One 76, QuickBooks Desktop Enterprise 76, Sage 100 75. See our full [ERP rankings](/erp-software).

## Which one fits you

- **Lowest cost, broadest apps:** [Odoo](/reviews/odoo). Start with the apps that solve today's problem and check your partner's North American references.
- **Microsoft 365 company:** [Business Central](/reviews/dynamics-365-business-central). Published prices, deep Excel, Outlook, Teams and Power BI integration; manufacturing is on Premium.
- **Many users who need occasional access:** [Acumatica](/reviews/acumatica), which doesn't charge per user.
- **Inventory, orders and e-commerce at scale:** [NetSuite](/reviews/netsuite). The broadest suite, with a longer and costlier implementation.
- **Distribution with SAP in the group:** [SAP Business One](/reviews/sap-business-one).
- **US single-entity distributor or manufacturer with built-in payroll:** [Sage 100](/reviews/sage-100).
- **Finance is the bottleneck, several entities:** [Sage Intacct](/reviews/sage-intacct), with operations through its Distribution and Manufacturing Operations add-on.
- **Not ready for ERP yet:** [QuickBooks Desktop Enterprise](/reviews/quickbooks-enterprise) buys time, but plan your next system.

Comparing two finalists? Read [NetSuite vs Odoo](/compare/netsuite-vs-odoo), [Acumatica vs NetSuite](/compare/acumatica-vs-netsuite) or [NetSuite vs QuickBooks Online](/compare/netsuite-vs-quickbooks-online).

## What ERP really costs

License price is only part of the cost. Budget for:

1. **Subscription:** per user (Odoo, Business Central, NetSuite) or by modules and resources (Acumatica).
2. **Implementation:** configuration, data migration, integrations and training, usually by a partner.
3. **Add-ons:** e-commerce, payroll, advanced warehouse management, EDI.
4. **Internal time:** someone on your team will spend significant time on the project.
5. **Renewals:** ask for renewal price caps in writing.

Our [ERP pricing guide](/guides/erp-pricing-small-midsize-business) breaks these down in detail.

## Red flags when choosing

- A demo that shows generic features instead of your real processes.
- A partner with no customers in your industry or region.
- Heavy customization proposed before you've tried the standard workflows.
- Implementation quoted as "time and materials" with no scope or cap.
- No plan for data migration and training.
`,
    faqs: [
      { q: "What is the best ERP for a small business?", a: "It depends on your needs. Odoo is the lowest-cost broad suite, Business Central suits Microsoft-centric companies with published pricing, Acumatica suits companies with many occasional users, and NetSuite suits product companies that need inventory, orders and e-commerce in one suite." },
      { q: "How much does ERP cost for a small business?", a: "Published prices start at $31.10 per user per month for Odoo Standard and $80 for Business Central Essentials, billed annually (checked November 2026). Acumatica, NetSuite, SAP Business One, Sage 100 and Sage Intacct are quoted. Implementation is extra." },
      { q: "When does a small business need ERP?", a: "When inventory, orders, purchasing and finance need to work from one database, typically with multi-location inventory, manufacturing, several entities or too many manual handoffs between systems." },
      { q: "Is QuickBooks an ERP?", a: "No. QuickBooks is accounting software. QuickBooks Desktop Enterprise adds advanced inventory and industry editions, but it isn't a full ERP." },
      { q: "What is the cheapest ERP?", a: "Odoo, which offers a free single-app plan and paid plans from $31.10 per user per month billed yearly in the US (checked November 2026). Total cost depends on implementation and the apps you need." },
    ],
    sources: [SRC.odoo, SRC.bc, SRC.acumatica, SRC.netsuite, SRC.b1, SRC.s100, SRC.intacct, SRC.qbe],
  },
];
