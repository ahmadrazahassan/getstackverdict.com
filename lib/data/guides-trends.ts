import type { Guide } from "@/lib/types";
import { images } from "./images";

/*
 * Timely, issue-driven guides. Dates and rates were checked against primary sources
 * (Microsoft, Intuit, Canada.ca and state-tax trackers) on 2026-11-29; see each guide's sources.
 */

const D = "2026-11-29";

const SRC = {
  gpBlog: { label: "Microsoft: Announcing end of support for Dynamics GP (updated January 15, 2025)", url: "https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2024/09/25/announcing-end-of-support-for-dynamics-gp/" },
  gpLearn: { label: "Microsoft Learn: Discontinuing support for Dynamics GP", url: "https://learn.microsoft.com/en-us/dynamics-gp/" },
  sageGp: { label: "Sage Intacct vs Microsoft Dynamics GP (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/switch-to-sage/microsoft-dynamics-gp-alternative/" },
  intacct: { label: "Sage Intacct overview and FAQ (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/" },
  qbStopSell: { label: "Intuit: QuickBooks Desktop to stop selling to new U.S. subscribers", url: "https://quickbooks.intuit.com/r/whats-new/quickbooks-desktop-stop-sell/" },
  qbCanada: { label: "Intuit Canada: QuickBooks Desktop sale discontinuation FAQ", url: "https://quickbooks.intuit.com/learn-support/en-ca/help-article/move-online/quickbooks-desktop-sale-discontinuation-frequently/L7xAutK9f_CA_en_CA" },
  qb2023: { label: "Intuit: QuickBooks Desktop 2023 service discontinuation policy", url: "https://quickbooks.intuit.com/learn-support/en-us/help-articles/quickbooks-desktop-service-discontinuation-disco-policy-and/00/262471" },
  s50us: { label: "Sage 50 Cloud overview and FAQ (Sage US)", url: "https://www.sage.com/en-us/products/sage-50/" },
  s50ca: { label: "Sage 50 pricing (Sage Canada)", url: "https://www.sage.com/en-ca/products/sage-50/pricing/" },
  cppCanada: { label: "Canada.ca: CPP maximum amounts and related figures (2026)", url: "https://www.canada.ca/en/employment-social-development/programs/pensions/pension/statistics/2026-quarterly-july-september.html" },
  cppIe: { label: "Investment Executive: CRA announces CPP maximum pensionable earnings for 2026", url: "https://www.investmentexecutive.com/industry-news/cra-announces-cpp-maximum-pensionable-earnings-for-2026/" },
  carleton: { label: "Carleton University: statutory deductions (2026 figures)", url: "https://carleton.ca/hr-payroll/your-pay-information/statutory-deductions/" },
  dayforce: { label: "Dayforce: Canada federal tax and EI tables notice (2026 rates, incl. Québec EI)", url: "https://help.dayforce.com/r/documents/Tax-and-Garnishment-Tables-Notice-2025-19/Canada-Taxes-Federal" },
  payCa: { label: "Sage Payroll pricing (Sage Canada)", url: "https://www.sage.com/en-ca/sage-business-cloud/payroll/pricing/" },
  payCaProduct: { label: "Sage Payroll overview and FAQ (Sage Canada)", url: "https://www.sage.com/en-ca/sage-business-cloud/payroll/" },
  avalaraKy: { label: "Avalara: Kentucky removes its transaction threshold (April 2026)", url: "https://www.avalara.com/us/en/blog/2026/04/kentucky-removes-transaction-threshold-taxes-data-brokering-services" },
  avalaraStates: { label: "Avalara: States eliminating economic nexus transaction thresholds", url: "https://www.avalara.com/us/en/blog/2025/06/states-eliminating-economic-nexus-transaction-thresholds" },
  kintsugi: { label: "Kintsugi: Economic nexus by state (2026)", url: "https://trykintsugi.com/sales-tax-guides/usa/economic-nexus" },
  intacctR4: { label: "Sage Intacct 2026 Release 4 notes (Avalara and Sovos updates)", url: "https://www.intacct.com/ia/docs/en_US/releasenotes/2026/2026_Release_4/2026-R4-home.htm" },
  accCa: { label: "Sage Accounting overview (Sage Canada)", url: "https://www.sage.com/en-ca/sage-business-cloud/accounting/" },
  intacctExtended: { label: "Sage Intacct extended capabilities (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/product-capabilities/extended-capabilities/" },
  intacctOps: { label: "Distribution and Manufacturing Operations for Sage Intacct", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/product-capabilities/extended-capabilities/sage-distribution-and-manufacturing-operations/" },
  x3: { label: "Sage X3 overview and FAQ (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/sage-x3/" },
  s100: { label: "Sage 100 overview and FAQ (Sage US)", url: "https://www.sage.com/en-us/products/sage-100/" },
};

export const trendGuides: Guide[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "dynamics-gp-end-of-life-alternatives",
    title: "Microsoft Dynamics GP End of Life: Key Dates, Risks and the Best Alternatives in 2026",
    metaTitle: "Dynamics GP End of Life: Dates & Best Alternatives (2026)",
    metaDescription: "Dynamics GP support ends December 31, 2029 and security patches April 30, 2031. What it means, your options and how to plan a migration.",
    dek: "Microsoft will end Dynamics GP support at the end of 2029. Here's what actually stops, when it stops, and how to choose between Business Central, Sage Intacct, NetSuite and Acumatica without a last-minute scramble.",
    keywords: ["dynamics gp end of life", "dynamics gp end of support", "dynamics gp replacement", "dynamics gp alternatives", "migrate from dynamics gp", "great plains end of life"],
    topic: "erp",
    trending: true,
    category: "erp-software",
    market: "ALL",
    image: images.ceoPlanning,
    readMinutes: 12,
    published: D,
    updated: D,
    related: ["sage-intacct", "dynamics-365-business-central", "netsuite", "acumatica"],
    relatedGuides: ["erp-vs-accounting-software", "sage-intacct-implementation-guide", "multi-entity-accounting-consolidation"],
    keyTakeaways: [
      "Microsoft ends Dynamics GP product support, enhancements, regulatory (tax) updates and technical support on December 31, 2029.",
      "Security updates and patches, if needed, continue until April 30, 2031.",
      "The end date was moved from September 30, 2029 so GP customers can meet payroll and tax obligations for the full year.",
      "Without tax updates after 2029, running US payroll in GP becomes the first real risk; plan payroll's replacement early.",
      "Start selection 18–24 months before you need to be live; Microsoft points to Business Central, while Sage, NetSuite and Acumatica all target GP customers.",
    ],
    body: `
## The dates that matter

Microsoft has confirmed the end of Dynamics GP (formerly Great Plains):

| Date | What happens |
|---|---|
| **December 31, 2029** | End of product enhancements, **regulatory (tax) updates** and **technical support** |
| **April 30, 2031** | End of **security updates and patches** (if needed) |

Microsoft originally announced September 30, 2029, then moved the support end to **December 31, 2029** "to allow GP customers to meet their payroll and taxes obligations for the full year." Microsoft also warns that, as resources for GP become more limited, "the level of support we can offer may no longer match the standards you've come to expect."

## What "end of life" really means for you

GP won't switch off on January 1, 2030. But after that date:

- **No tax table updates.** US payroll in GP becomes risky as soon as federal and state rates change. For most GP customers this is the first hard deadline.
- **No technical support.** Problems become your partner's (or your own) to solve.
- **No new features or regulatory changes.** New reporting or compliance requirements won't come to GP.
- **Security patches end in 2031.** After that, running GP is an audit and cyber-insurance conversation.
- **Shrinking ecosystem.** Add-on vendors and partners will move their investment to other platforms.

## Why you shouldn't wait until 2029

A mid-market ERP or financial system project typically takes several months to implement (Sage, for example, says Intacct implementations typically take 3–6 months), and selection, budgeting and data cleanup add more. Add partner capacity: thousands of GP customers will be looking for the same consultants in 2028 and 2029. Starting **18–24 months before your target go-live** keeps you out of that crunch.

## Your options

### 1. Dynamics 365 Business Central

Microsoft's recommended path and "flagship SMB ERP." It's the most familiar destination for Microsoft-centric teams, with published per-user pricing and broad operational scope (sales, purchasing, inventory, projects and manufacturing on higher tiers). Read our [Business Central review](/reviews/dynamics-365-business-central).

### 2. Sage Intacct

Sage actively targets GP customers. On its GP comparison page, Sage highlights true cloud, a dimensional account structure, shared multi-entity management, **automated eliminations**, dynamic and cross-entity allocations, subscription billing, advanced revenue recognition, grant tracking and continuous consolidation. It's the strongest fit when GP's pain is **reporting, multi-entity consolidation or the close**. Read our [Sage Intacct review](/reviews/sage-intacct).

### 3. NetSuite

A full cloud ERP suite with finance, inventory, order management and optional CRM and e-commerce. A strong fit when you also want to consolidate operational systems. See [NetSuite vs Sage Intacct](/compare/netsuite-vs-sage-intacct).

### 4. Acumatica

Cloud ERP priced by resources rather than users, with industry editions for distribution, manufacturing and construction. See [Acumatica vs Sage Intacct](/compare/acumatica-vs-sage-intacct).

## Which GP replacement fits?

| If your GP pain is mainly… | Shortlist first |
|---|---|
| Consolidation, intercompany and reporting | Sage Intacct |
| Staying in the Microsoft ecosystem | Business Central |
| Replacing finance plus several operational systems | NetSuite |
| Distribution or manufacturing with many casual users | Acumatica or Business Central |
| Nonprofit fund and grant accounting | Sage Intacct (or [Blackbaud Financial Edge NXT](/reviews/blackbaud-financial-edge-nxt)) |
| Construction job cost and WIP | [Sage Intacct Construction](/reviews/sage-intacct-construction) |

## Six questions to answer before you choose

Sage's GP page frames the decision well, and we agree with the questions:

1. **Are you replacing only GP, or the add-ons, reports and manual processes around it?** Inventory every add-on and custom report.
2. **How will reporting work?** If you rely on report writers and exports, prioritize native, dimensional reporting.
3. **Does the replacement handle multi-entity properly?** Entities, currencies, funds or business units should consolidate without spreadsheets.
4. **How much IT time does GP consume today?** Servers, upgrades and backups disappear with true cloud software.
5. **What happens to payroll?** Decide whether payroll moves to the new system, a payroll provider or an HCM platform, and when.
6. **Have you allowed enough time?** Discovery, data cleanup and testing all take longer than expected.

## Mapping GP account segments to dimensions

GP stores reporting detail in **account segments**, for example 100-6100-20 for company 100, account 6100, department 20. In a dimensional system such as Sage Intacct, that becomes **one account (6100)** tagged with **entity 100** and **department 20**. Collapsing segments into dimensions often cuts the chart of accounts dramatically and makes new report combinations possible without new accounts.

## What to export from GP before you move

- Trial balances by period for at least the comparative years you report.
- Open AR and AP with invoice-level detail.
- Vendor, customer and item masters (cleaned).
- Fixed asset registers with cost, accumulated depreciation and methods.
- Payroll year-to-date and history needed for year-end forms.
- Custom report definitions, so you can rebuild what people actually use.

Keep GP available read-only (or archive the database) for audit lookups.

## A realistic GP migration plan

1. **Now:** inventory GP modules, add-ons, integrations, custom reports and payroll. Clean up vendors, customers and the chart of accounts.
2. **Selection (2–4 months):** scripted demos using your own reports and month-end scenarios. Compare at least two systems and two partners.
3. **Design (1–2 months):** chart of accounts and dimension redesign. GP account segments often map neatly to dimensions.
4. **Build and migrate (2–4 months):** opening balances, open items and summarized history. Keep GP read-only for audit lookups.
5. **Go live** at a fiscal-year or quarter start, ideally with payroll switched at a calendar-year boundary.

## Bottom line

You have time, but not as much as the 2029 date suggests once you account for selection, partner availability and payroll. If your GP frustrations are about reporting and consolidation, put **Sage Intacct** on the shortlist alongside Microsoft's **Business Central**, and run both through the same scripted demo.
`,
    faqs: [
      { q: "When does Dynamics GP support end?", a: "Microsoft ends Dynamics GP product enhancements, regulatory (tax) updates and technical support on December 31, 2029. Security updates and patches, if needed, continue until April 30, 2031." },
      { q: "Can I keep using Dynamics GP after 2029?", a: "The software won't stop working, but you'll lose tax updates and support, and security patches end in April 2031. Running US payroll in GP becomes risky as soon as tax rates change." },
      { q: "What is the best replacement for Dynamics GP?", a: "It depends on your pain points. Business Central is Microsoft's recommended path; Sage Intacct is strongest for multi-entity reporting and the close; NetSuite suits companies replacing several operational systems; Acumatica suits operations-heavy businesses." },
      { q: "How long does a Dynamics GP migration take?", a: "Allow 18–24 months from the start of selection to a comfortable go-live. The implementation itself typically takes several months; Sage, for example, says Intacct implementations typically take 3–6 months." },
      { q: "Should payroll move at the same time as the GL?", a: "Not necessarily. Many organizations move payroll at a calendar-year boundary to simplify year-end forms, even if finance goes live at a different time." },
    ],
    sources: [SRC.gpBlog, SRC.gpLearn, SRC.sageGp, SRC.intacct],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "quickbooks-desktop-discontinued-alternatives",
    title: "QuickBooks Desktop Is Being Phased Out: What's Changing and Your Best Alternatives (US & Canada)",
    metaTitle: "QuickBooks Desktop Phase-Out: What Changes & Alternatives",
    metaDescription: "Intuit stopped selling QuickBooks Desktop Pro Plus and Premier Plus to new US subscribers. What changed, what it means and the best alternatives.",
    dek: "Intuit has stopped selling most QuickBooks Desktop products to new customers in the US and Canada. Here's exactly what changed, what it means if you're already on Desktop, and the best alternatives for each kind of business.",
    keywords: ["quickbooks desktop discontinued", "quickbooks desktop alternative", "quickbooks desktop end of life", "quickbooks desktop replacement", "sage 50 vs quickbooks desktop", "quickbooks desktop canada discontinued"],
    topic: "accounting",
    trending: true,
    category: "accounting-software",
    market: "ALL",
    image: images.smallTeam,
    readMinutes: 11,
    published: D,
    updated: D,
    related: ["sage-50", "quickbooks-online", "xero", "sage-accounting", "sage-intacct"],
    relatedGuides: ["sage-50-pricing", "quickbooks-to-sage-intacct-migration", "outgrowing-quickbooks"],
    keyTakeaways: [
      "After September 30, 2024, Intuit stopped selling new subscriptions of QuickBooks Desktop Pro Plus, Premier Plus, Mac Plus and Desktop Enhanced Payroll to new US subscribers.",
      "Existing US subscribers can keep renewing; QuickBooks Desktop Enterprise is still sold.",
      "In Canada, Intuit stopped selling QuickBooks Desktop Pro, Premier and Desktop Payroll to new subscribers from April 2025.",
      "Intuit retires each Desktop version on a schedule; unsupported versions lose payroll, payments, bank feeds and security updates.",
      "Sage 50 is the closest desktop-style alternative (with a cloud edition and free QuickBooks migration); multi-entity businesses should look at Sage Intacct.",
    ],
    body: `
## What Intuit actually changed

**United States.** Intuit says that after **September 30, 2024** it no longer sells new subscriptions to US subscribers of:

- QuickBooks Desktop **Pro Plus**
- QuickBooks Desktop **Premier Plus**
- QuickBooks Desktop **Mac Plus**
- QuickBooks Desktop **Enhanced Payroll**

Intuit is explicit that this is "not a discontinuation (sunset)" of the product line: **existing subscribers can continue to renew**, and Intuit continues to provide security updates, product updates and support for them. **QuickBooks Desktop Enterprise is not affected** and is still sold to new customers. Intuit also stopped selling Desktop software online.

**Canada.** Intuit's Canadian FAQ says that starting **April 2025**, it stopped selling **QuickBooks Desktop Pro, QuickBooks Desktop Premier and QuickBooks Desktop Payroll** to new Canadian subscribers.

**Version retirements.** Separately, Intuit discontinues each Desktop **version** on a schedule. For example, Intuit's policy page says QuickBooks Desktop **2023** products were discontinued after **May 31, 2026**. Once a version is unsupported, Intuit says you lose live technical support and add-on services such as **Desktop Payroll, Desktop Payments and online bank feeds**, as well as the latest security patches.

## What this means if you're on QuickBooks Desktop today

- **You can keep going** if you're an existing Plus subscriber on a supported version, but you're on a product Intuit is steering customers away from.
- **New entities or new businesses** can't buy Pro Plus or Premier Plus in the US (or Pro and Premier in Canada).
- **Older versions are the real risk.** If you're on an unsupported year, payroll, bank feeds and security updates stop.
- **Intuit's preferred path is QuickBooks Online** (or Enterprise for Desktop users who need it).

## Your alternatives

### Stay with Intuit: QuickBooks Online or Enterprise

**QuickBooks Online** is Intuit's recommended destination and has the largest app ecosystem. Intuit says migration from Desktop is "easier than ever." It suits most service businesses. **QuickBooks Desktop Enterprise** remains available if you need a desktop product with more capacity. Read our [QuickBooks Online review](/reviews/quickbooks-online).

### Sage 50: the closest desktop-style alternative

[Sage 50](/reviews/sage-50) (the former Peachtree in the US) is the most natural fit for Desktop users who rely on **inventory, assemblies and job costing**:

- **Sage 50 Cloud** gives secure access from any device with real-time collaboration, while **Sage 50 Desktop** remains available as a local install.
- Every plan includes **unlimited phone and chat support**.
- Sage offers **free data migration from most QuickBooks versions**, and Sage support experts can run the import.
- Separate **US and Canadian editions**, with W-2 or T4 payroll add-ons.
- US pricing starts at **$132.17/month** or **$1,448/year** for Pro; see our [Sage 50 pricing guide](/guides/sage-50-pricing).

### Xero

A cloud ledger popular with accountants, with unlimited users on every plan. A good fit for service businesses that don't need deep inventory. See [QuickBooks Online vs Xero](/compare/quickbooks-online-vs-xero).

### Sage Accounting (Canada)

For Canadian small businesses that mainly invoice and file sales tax, [Sage Accounting](/reviews/sage-accounting) costs **$23–$72 CAD a month**, handles **GST/HST/PST/QST**, and includes unlimited users from the Standard plan.

### Sage Intacct (if you've outgrown QuickBooks entirely)

If you run **multiple entities**, consolidate in spreadsheets or need stronger controls, the phase-out is a good moment to skip a sideways move. Read [How to migrate from QuickBooks to Sage Intacct](/guides/quickbooks-to-sage-intacct-migration).

## What it costs to switch (US list prices)

| Option | Entry price | What you get at that price |
|---|---|---|
| QuickBooks Online Simple Start | $38/month | 1 user, invoicing, bank feeds, sales tax tracking |
| QuickBooks Online Plus | $140/month | 5 users, inventory, project profitability, budgets |
| Sage 50 Pro | $132.17/month or $1,448/year | 1 user, inventory, assemblies, job management, unlimited phone support |
| Sage 50 Premium | $182.50/month or $1,947/year | 1–5 users, multiple companies, job costing by phase, audit trails |
| Sage 50 Quantum | $271.17/month or $2,841/year | Up to 40 users, role-based permissions, workflows |

Vendors run frequent promotions, so treat these as list prices and check our reviews for the latest.

## Moving off QuickBooks Desktop Payroll

Intuit no longer sells **Desktop Enhanced Payroll** to new US subscribers, although existing subscribers can renew. If you're replacing it:

- **Switch at a calendar-year boundary** when you can, so one system produces every W-2 (or T4 in Canada).
- If you must switch mid-year, **import year-to-date totals** for every employee and check the first pay run line by line.
- Intuit points Desktop customers to **QuickBooks Online Payroll**; Sage 50 users can add Sage's **do-it-yourself payroll module** (W-2s in the US, T4s in Canada); full-service providers such as ADP and Paychex are also options.

## If you're on an older Desktop version

Check your version under Help > About. If it's past Intuit's discontinuation date, you've already lost payroll, payments, bank feeds and security updates, which is a risk for both compliance and cyber insurance. Prioritize the move over everything else on this list.

## Which alternative fits your business?

| Your situation | Best next step |
|---|---|
| Service business, simple books | QuickBooks Online or Xero |
| Inventory, assemblies or job costing; want phone support | **Sage 50** |
| Want to stay on desktop software | Sage 50 Desktop or QuickBooks Desktop Enterprise |
| Canadian small business, bilingual needs | **Sage Accounting** or Sage 50 (Canadian edition) |
| Two or more entities, slow close, investor reporting | **Sage Intacct** |

## Your QuickBooks Desktop exit checklist

1. **Check your version and renewal date** against Intuit's discontinuation schedule.
2. **Reconcile every account** and clean up vendors, customers and items.
3. **List every connected app**, including payroll, payments and bank feeds.
4. **Pick a cutover date** at a month, quarter or year start; payroll is easiest at a calendar-year boundary.
5. **Run a parallel month** and compare the trial balance and agings.
6. **Keep a read-only copy** of your Desktop file for audits.
`,
    faqs: [
      { q: "Is QuickBooks Desktop being discontinued?", a: "Intuit stopped selling new subscriptions of Desktop Pro Plus, Premier Plus, Mac Plus and Enhanced Payroll to new US subscribers after September 30, 2024, but says existing subscribers can continue to renew and that this isn't a sunset of the product line. QuickBooks Desktop Enterprise is still sold." },
      { q: "Is QuickBooks Desktop still sold in Canada?", a: "Intuit's Canadian FAQ says it stopped selling QuickBooks Desktop Pro, Premier and Desktop Payroll to new Canadian subscribers starting April 2025." },
      { q: "What happens when my QuickBooks Desktop version is discontinued?", a: "Intuit says unsupported versions lose live technical support and add-on services such as Desktop Payroll, Desktop Payments and online bank feeds, and no longer receive the latest security patches." },
      { q: "What is the best alternative to QuickBooks Desktop?", a: "For inventory and job costing with phone support, Sage 50 is the closest match and offers free QuickBooks migration. Service businesses often move to QuickBooks Online or Xero, and multi-entity businesses should consider Sage Intacct." },
      { q: "Can I move QuickBooks Desktop data to Sage 50?", a: "Yes. Sage says Sage 50 offers free data migration from most QuickBooks versions, and Sage support experts can run the import for you." },
    ],
    sources: [SRC.qbStopSell, SRC.qbCanada, SRC.qb2023, SRC.s50us, SRC.s50ca, SRC.accCa],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "canada-payroll-2026-cpp-ei-changes",
    title: "Canadian Payroll 2026: New CPP, CPP2 and EI Limits (and What Your Payroll Software Must Handle)",
    metaTitle: "Canada Payroll 2026: CPP, CPP2 & EI Rates and Maximums",
    metaDescription: "2026 Canadian payroll: CPP YMPE $74,600, CPP2 YAMPE $85,000, EI max insurable $68,900 at 1.63%, worked maximums and a software checklist.",
    dek: "Every January the CPP and EI limits move. Here are the 2026 numbers, worked maximums for employees and employers, the Québec differences, and what to check in your payroll software.",
    keywords: ["canada payroll 2026", "cpp 2026 maximum", "cpp2 2026", "ei 2026 maximum insurable earnings", "2026 ympe yampe", "payroll software canada"],
    topic: "payroll",
    trending: true,
    category: "payroll-software",
    market: "CA",
    image: images.documentsTable,
    readMinutes: 10,
    published: D,
    updated: D,
    related: ["sage-payroll", "wagepoint", "adp-run", "rippling", "sage-50"],
    relatedGuides: ["cross-border-payroll-us-canada", "gst-hst-qst-accounting-software-canada", "sales-tax-economic-nexus-2026"],
    keyTakeaways: [
      "CPP 2026: YMPE $74,600, basic exemption $3,500, rate 5.95%, maximum employee contribution $4,230.45 (employers match).",
      "CPP2 2026: second ceiling (YAMPE) $85,000, rate 4% on earnings between $74,600 and $85,000, maximum employee contribution $416.",
      "EI 2026: maximum insurable earnings $68,900, employee rate 1.63%, maximum employee premium $1,123.07; employers pay 1.4× (up to $1,572.30).",
      "Québec employers deduct QPP instead of CPP and use a lower EI rate (1.30% in 2026) because of QPIP.",
      "Payroll software should apply the new limits automatically from the first 2026 pay and stop deductions at the annual maximums.",
    ],
    body: `
## The 2026 numbers at a glance

| Item | 2026 | 2025 |
|---|---|---|
| CPP year's maximum pensionable earnings (YMPE) | **$74,600** | $71,300 |
| CPP basic exemption | $3,500 | $3,500 |
| CPP employee and employer rate | 5.95% each | 5.95% each |
| Maximum CPP employee contribution | **$4,230.45** | $4,034.10 |
| CPP2 year's additional maximum pensionable earnings (YAMPE) | **$85,000** | $81,200 |
| CPP2 employee and employer rate | 4% each | 4% each |
| Maximum CPP2 employee contribution | **$416.00** | $396.00 |
| EI maximum insurable earnings | **$68,900** | $65,700 |
| EI employee premium rate (outside Québec) | **1.63%** | 1.64% |
| Maximum EI employee premium (outside Québec) | **$1,123.07** | $1,077.48 |
| EI employer premium | 1.4 × employee premium (up to $1,572.30) | 1.4 × employee premium |

Self-employed people pay both halves of CPP (11.90%) and CPP2 (8.00%).

## How the maximums are calculated

**CPP (first tier):** (YMPE − basic exemption) × rate = ($74,600 − $3,500) × 5.95% = **$4,230.45**. The employer contributes the same amount.

**CPP2 (second tier):** (YAMPE − YMPE) × 4% = ($85,000 − $74,600) × 4% = **$416.00**. CPP2 applies only to earnings between the two ceilings, and the employer matches it.

**EI:** maximum insurable earnings × rate = $68,900 × 1.63% = **$1,123.07**. The employer pays 1.4 times the employee premium, or **$1,572.30** at the maximum.

**Total maximum employee CPP for 2026:** $4,230.45 + $416.00 = **$4,646.45**.

## Example: an employee earning $90,000 in 2026

| Deduction | Employee | Employer |
|---|---|---|
| CPP (capped at YMPE) | $4,230.45 | $4,230.45 |
| CPP2 (earnings between $74,600 and $85,000) | $416.00 | $416.00 |
| EI (capped at $68,900 insurable) | $1,123.07 | $1,572.30 |
| **Total** | **$5,769.52** | **$6,218.75** |

Income tax is on top of these and depends on the province and TD1 claims.

## Québec is different

- Québec employers deduct **Québec Pension Plan (QPP)** contributions instead of CPP.
- Because Québec runs its own parental insurance plan (**QPIP**), the **EI rate in Québec is lower: 1.30% in 2026**.
- Year-end, Québec employees also receive an **RL-1** slip alongside the T4.

Make sure your payroll software handles QPP, QPIP and RL-1 if you have employees in Québec.

## What your payroll software must get right

1. **New limits from the first 2026 pay.** CPP, CPP2 and EI limits should update automatically; you shouldn't key them.
2. **Stopping at the maximums.** Deductions must stop once an employee hits the annual maximum, including for employees who change pay frequency mid-year.
3. **CPP2 on high earners.** CPP2 only applies between the two ceilings; check that bonuses and commissions are handled correctly.
4. **Provincial differences.** Income tax, vacation pay and statutory holidays vary by province.
5. **Year-end forms.** T4s (and RL-1s in Québec) by the end of February, plus **Records of Employment** when employees leave.
6. **Remittances.** Correct remitter type and due dates for source deductions.
7. **Garnishments** and other court-ordered deductions.

## Remitting source deductions on time

The CRA assigns each employer a **remitter type** based on its average monthly withholding:

| Remitter type | Who it usually applies to | When remittances are due |
|---|---|---|
| Quarterly | Eligible small employers with low withholding and a clean compliance history | By the 15th of the month after each quarter |
| Regular | Most employers | By the 15th of the month after the month deductions were made |
| Accelerated (threshold 1) | Larger employers | Up to twice a month |
| Accelerated (threshold 2) | The largest employers | Up to four times a month |

Late remittances attract penalties that rise with lateness (from 3% for one to three days late up to 10% when more than seven days late or not remitted), plus interest. Good payroll software calculates the remittance and reminds you of the due date.

## What Sage Payroll costs at different team sizes

Using Sage's published Canadian pricing ($20 base plus a per-employee fee, CAD, excluding tax):

| Employees | Essentials ($4.50) | Standard ($12) | Premium ($18) |
|---|---|---|---|
| 5 | $42.50/month | $80/month | $110/month |
| 10 | $65/month | $140/month | $200/month |
| 25 | $132.50/month | $320/month | $470/month |
| 50 | $245/month | $620/month | $920/month |

Sage says Sage Payroll is designed for 50 employees and can be extended to a maximum of 150.

## Canadian payroll software options

| Software | Best for | Pricing (CAD) |
|---|---|---|
| [Sage Payroll](/reviews/sage-payroll) | Small businesses that want payroll plus HR, designed for up to about 50 employees (maximum 150) | $20/month base plus $4.50, $12 or $18 per employee by plan |
| [Wagepoint](/reviews/wagepoint) | Focused, simple payroll for small teams | See review |
| [Sage 50 (Canadian edition)](/reviews/sage-50) with payroll | Small businesses already on Sage 50 that want accounting and T4 payroll together | Bundles from $218.33/month |
| [ADP](/reviews/adp-run) | Businesses that want a full-service provider | Quote |
| [Rippling](/reviews/rippling) | Companies paying employees in both the US and Canada | Quote |

Sage says **Sage Payroll** is CRA-compliant on every plan and covers direct deposit, tax filing and payments, **T4 and RL-1** files and slips, garnishments, **Records of Employment** and statements of remittance, with weekly, bi-weekly, semi-monthly and monthly pay runs.

## A January payroll checklist

- Confirm your software has applied the **2026 CPP, CPP2 and EI** figures.
- Collect updated **TD1** forms from employees who want to change claims.
- Reset year-to-date counters (most systems do this automatically).
- Review vacation and statutory holiday rules for each province.
- Confirm remitter type and remittance schedule with the CRA.
- Calendar the **T4/RL-1 deadline** for the end of February.

Paying staff in both countries? Read [Paying employees in the US and Canada](/guides/cross-border-payroll-us-canada).
`,
    faqs: [
      { q: "What is the maximum CPP contribution for 2026?", a: "The maximum employee CPP contribution is $4,230.45 (YMPE $74,600 minus the $3,500 exemption, at 5.95%), plus up to $416 in CPP2, for a total of $4,646.45. Employers match both." },
      { q: "What are the 2026 EI rates?", a: "Maximum insurable earnings are $68,900 and the employee rate is 1.63% outside Québec, for a maximum premium of $1,123.07. Employers pay 1.4 times the employee premium. In Québec the employee rate is 1.30%." },
      { q: "What is CPP2?", a: "CPP2 is the second tier of CPP contributions: 4% on earnings between the YMPE ($74,600 in 2026) and the YAMPE ($85,000 in 2026), paid by both employee and employer." },
      { q: "Does payroll software update CPP and EI automatically?", a: "Reputable Canadian payroll software applies the new limits from the first pay of the year. Confirm with your provider and check the first January pay run." },
      { q: "When are T4 slips due?", a: "T4 slips and the T4 summary are due by the end of February for the previous calendar year. Québec employees also receive an RL-1." },
    ],
    sources: [SRC.cppCanada, SRC.cppIe, SRC.carleton, SRC.dayforce, SRC.payCa, SRC.payCaProduct, SRC.s50ca],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "sales-tax-economic-nexus-2026",
    title: "Sales Tax in 2026: Economic Nexus Changes, Transaction Thresholds and When to Automate",
    metaTitle: "Sales Tax 2026: Economic Nexus Changes & Automation Guide",
    metaDescription: "Illinois and Kentucky dropped the 200-transaction nexus test in 2026. How economic nexus works now and when to automate sales tax.",
    dek: "States keep rewriting their economic nexus rules. Here's what changed for 2026, how to check where you owe sales tax, and when it's time to stop doing it by hand.",
    keywords: ["economic nexus 2026", "sales tax nexus by state", "200 transaction threshold removed", "sales tax automation software", "avalara sage intacct", "remote seller sales tax"],
    topic: "tax",
    trending: true,
    category: "accounting-software",
    market: "US",
    image: images.calculatorPaper,
    readMinutes: 10,
    published: D,
    updated: D,
    related: ["sage-intacct", "sage-50", "quickbooks-online", "netsuite"],
    relatedGuides: ["gst-hst-qst-accounting-software-canada", "erp-vs-accounting-software", "month-end-close-checklist"],
    keyTakeaways: [
      "Since the 2018 Wayfair decision, states can require remote sellers to collect sales tax once they pass an economic nexus threshold.",
      "The most common threshold is $100,000 in sales; a few states use $250,000 or require both sales and transactions.",
      "States keep dropping the 200-transaction test: Wyoming (2024), Alaska (January 2025), Utah (July 2025), Illinois (January 1, 2026) and Kentucky (August 1, 2026).",
      "Automate once you have nexus in several states, sell through marketplaces and your own site, or manage exemption certificates.",
      "Sage Intacct works with Avalara and Sovos (2026 R4 added Sovos for Order Entry and Avalara exemption certificate management); Sage 50 integrates with Avalara.",
    ],
    body: `
## How economic nexus works

Since the Supreme Court's 2018 decision in *South Dakota v. Wayfair*, states can require out-of-state sellers to collect and remit sales tax once they pass an **economic nexus** threshold, even with no physical presence. Every state with a sales tax now has a remote-seller rule.

Most states use a threshold of **$100,000 in sales** into the state during the current or previous year. Some differ: a few use **$250,000**, and at least one requires **both** $100,000 in sales and 200 transactions. Thresholds also differ in what counts (gross versus taxable sales, and whether marketplace sales are included).

## What changed: the 200-transaction test is disappearing

Many states originally copied South Dakota's rule: $100,000 in sales **or** 200 separate transactions. The transaction test caught small sellers with many low-value orders, so states have been removing it:

| State | Transaction test removed (per state-tax trackers) |
|---|---|
| Wyoming | 2024 |
| Alaska | January 2025 |
| Utah | July 2025 |
| Illinois | January 1, 2026 |
| Kentucky | August 1, 2026 (threshold now $100,000 in sales only) |

Counts of states still using a transaction test vary by source, so **check each state's revenue department** before relying on any list.

## What this means for you

- **Fewer small sellers** cross nexus thresholds by order count alone.
- **Sales value matters more.** Track gross and taxable sales by state, monthly.
- **Re-check registrations.** If you registered only because of the transaction test, you may be able to stop collecting in some states, but don't deregister without confirming the state's rules and lookback period.

## Marketplaces and sales tax

Every sales-tax state has a **marketplace facilitator** law: marketplaces such as Amazon collect and remit tax on sales they facilitate. Whether those sales count toward **your** threshold varies by state. If you also sell on your own website, you may still need to register and collect on direct sales.

## When to automate sales tax

Doing sales tax by hand works for a few states. Automate when any of these is true:

- You have **nexus in more than about five states**.
- You sell through **your own site plus marketplaces**.
- You sell **products with different taxability** (clothing, food, software, services).
- You manage **exemption certificates** for wholesale, nonprofit or government customers.
- You've had a **notice or audit**.

## What sales tax automation does

1. **Rate determination** by exact address, product taxability and customer exemption.
2. **Nexus monitoring** to warn you before you cross a threshold.
3. **Exemption certificate management**, including collection and expiry tracking.
4. **Returns and filing**, often as an add-on service.
5. **Use tax** on purchases where the vendor didn't charge sales tax.

## Sage options for sales tax

- **Sage Intacct:** integrates with **Avalara** and **Sovos**. In 2026 Release 4, Sage added **Sovos Sales Tax for Order Entry**, made **exemption certificate management with Avalara** generally available, and made **Avalara use tax in Purchasing** generally available (all US). Intacct also has its own **sales and use tax** module in its extended capabilities. Read our [Sage Intacct review](/reviews/sage-intacct).
- **Sage 50:** Sage lists **Avalara** among Sage 50's integrations. Read our [Sage 50 review](/reviews/sage-50).

## Selling into Canada too?

Canada works differently: **GST/HST** registration generally applies once you exceed the **$30,000** small-supplier threshold, and **British Columbia, Saskatchewan, Manitoba and Québec** have their own provincial taxes. Read [GST/HST, PST and QST: choosing Canadian accounting software](/guides/gst-hst-qst-accounting-software-canada).

## Taxability varies more than rates

Rates are only half the problem. The same product can be taxable in one state and exempt in the next: software and SaaS, digital goods, clothing, groceries and many services are treated differently across states. That's why automation tools ask you to map each item to a **tax code** rather than a rate.

## Sage 50 vs Sage Intacct for sales tax

| Need | Sage 50 | Sage Intacct |
|---|---|---|
| A few states, simple products | Built-in tax codes | Built-in sales and use tax module |
| Many states and channels | Avalara integration | Avalara or Sovos integration |
| Exemption certificates | Through Avalara | Avalara exemption certificate management (GA in 2026 R4) |
| Use tax on purchases | Manual or via Avalara | Avalara use tax in Purchasing (GA in 2026 R4) |
| Multiple entities | One company file per entity | Multi-entity in one system |

## What triggers notices and audits

- **Large exempt sales** without valid certificates on file.
- **Late registration** after crossing a threshold (states can look back to when nexus began).
- **Missed or late returns**, including zero-dollar returns in states where you're registered.
- **Mismatches** between marketplace and direct sales reporting.

## A quarterly sales tax checklist

- Review sales by state against each state's current threshold.
- Confirm marketplace versus direct sales by state.
- Check exemption certificates for expiry.
- Reconcile tax collected to tax filed.
- Watch for state law changes; thresholds and rules change every year.
`,
    faqs: [
      { q: "What is economic nexus?", a: "Economic nexus is a state's rule that requires out-of-state sellers to collect sales tax once their sales into the state pass a threshold, even with no physical presence. It followed the 2018 South Dakota v. Wayfair decision." },
      { q: "What is the economic nexus threshold in most states?", a: "Most states use $100,000 in sales into the state in the current or prior year. A few use $250,000, and some still include a 200-transaction test." },
      { q: "Which states removed the 200-transaction threshold?", a: "State-tax trackers list Wyoming (2024), Alaska (January 2025), Utah (July 2025), Illinois (January 1, 2026) and Kentucky (August 1, 2026), among others. Confirm current rules with each state." },
      { q: "Does Sage Intacct calculate sales tax?", a: "Intacct has a sales and use tax module and integrates with Avalara and Sovos. In 2026 Release 4, Sage added Sovos for Order Entry and made Avalara exemption certificate management generally available." },
      { q: "When should a small business automate sales tax?", a: "When it has nexus in several states, sells through multiple channels, sells products with different taxability, or manages exemption certificates." },
    ],
    sources: [SRC.avalaraKy, SRC.avalaraStates, SRC.kintsugi, SRC.intacctR4, SRC.intacctExtended, SRC.s50us],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "erp-vs-accounting-software",
    title: "ERP vs Accounting Software: Which Does Your Business Actually Need?",
    metaTitle: "ERP vs Accounting Software: Which Do You Need? (2026)",
    metaDescription: "ERP vs accounting software explained: what each does, the cloud financials middle ground, signs you need ERP, costs and the Sage lineup.",
    dek: "Vendors blur the line between accounting software, financial management and ERP. Here's a plain-English way to tell them apart, the signs you need each, and how the Sage lineup maps to every stage.",
    keywords: ["erp vs accounting software", "do i need an erp", "accounting software vs erp", "when to move to erp", "cloud erp small business", "sage erp"],
    topic: "erp",
    category: "erp-software",
    market: "ALL",
    image: images.warehouseAisle,
    readMinutes: 10,
    published: D,
    updated: D,
    related: ["sage-intacct", "sage-x3", "sage-100", "netsuite", "dynamics-365-business-central", "acumatica"],
    relatedGuides: ["best-erp-for-small-business", "dynamics-gp-end-of-life-alternatives", "outgrowing-quickbooks"],
    keyTakeaways: [
      "Accounting software records and reports financial transactions; ERP runs operations (inventory, purchasing, orders, production) on the same database.",
      "There's a middle ground: cloud financial management such as Sage Intacct, which goes deep on finance and adds operations through modules.",
      "You need ERP when operational data (stock, orders, production) is the bottleneck, not just reporting.",
      "Sage's lineup covers every stage: Sage Accounting and Sage 50, Sage Intacct, Intacct with Distribution and Manufacturing Operations, Sage 100 and 300, and Sage X3.",
      "Buy for your next three to five years, not your next three months.",
    ],
    body: `
## The simple definitions

**Accounting software** records financial transactions and produces financial statements: general ledger, invoices, bills, bank reconciliation and reports. Examples: QuickBooks Online, Xero, [Sage 50](/reviews/sage-50) and, in Canada, [Sage Accounting](/reviews/sage-accounting).

**ERP (enterprise resource planning)** runs the operations of the business on the same database as finance: inventory, purchasing, sales orders, warehousing, production and often CRM. Examples: [Sage X3](/reviews/sage-x3), [NetSuite](/reviews/netsuite), [Business Central](/reviews/dynamics-365-business-central), [Acumatica](/reviews/acumatica).

**Cloud financial management** is the middle ground: a system that goes far deeper than small-business accounting on finance (multi-entity, dimensions, revenue recognition, close automation) and adds operations through modules. [Sage Intacct](/reviews/sage-intacct) is the leading example; Sage describes it as "cloud ERP financial management."

## Side-by-side

| | Accounting software | Cloud financial management | ERP |
|---|---|---|---|
| Core job | Record and report | Finance at scale | Run operations and finance together |
| Entities | Usually one per file | Many, with consolidation | Many |
| Reporting | Account-based | Dimensional | Varies; often dimensional |
| Inventory and orders | Basic or none | Through add-on modules | Built in |
| Manufacturing | Assemblies at most | Add-on (e.g., work orders and MRP) | Built in, often deep |
| Implementation | Days to weeks | Months | Months to quarters |
| Typical cost | Tens to hundreds of dollars a month | Five-figure annual subscriptions | Five- to six-figure annual subscriptions |

## Signs accounting software is still enough

- One legal entity, or a couple that close quickly.
- Inventory is simple or nonexistent.
- Reports come straight from the system without heavy spreadsheet work.
- You close the books within about a week.

## Signs you need cloud financial management

- **Two or more entities** with intercompany activity.
- A close that takes **more than two weeks**.
- Reporting by **location, department, project or fund** lives in spreadsheets.
- Investors, lenders or auditors want **controls, workflows and audit trails**.
- You need **ASC 606** revenue recognition or **fund accounting**.

## Signs you need ERP

- **Inventory and orders** are the bottleneck: stockouts, oversells, manual order entry.
- You **manufacture**, with bills of materials, routings and MRP.
- You run **multiple warehouses or sites**.
- You need **lot or serial traceability** for compliance or recalls.
- Operations teams outnumber finance users and need the same live data.

## The Sage lineup, mapped to your stage

| Stage | Sage product | Why |
|---|---|---|
| Starting out in Canada | Sage Accounting | Simple cloud books with GST/HST/PST/QST, $23–$72 CAD a month |
| Small business with inventory or job costing | Sage 50 | Inventory, assemblies and job costing with phone support |
| Multi-entity, finance-led growth | Sage Intacct | Dimensions, consolidation, AI agents, industry solutions |
| Finance-led with distribution or light manufacturing | Sage Intacct + Distribution and Manufacturing Operations | Sales orders, multi-warehouse inventory, work orders and MRP on the Intacct platform |
| Single-entity US distributor or manufacturer preferring on-premises | Sage 100 | Modular ERP with built-in US payroll |
| Multi-entity, multi-currency midsize business | Sage 300 | Multi-currency, multi-lingual ERP with in-house or partner-cloud deployment |
| Complex, multi-site or process manufacturing | Sage X3 | Batch genealogy, advanced WMS, 80+ countries |

See the full lineup in our [Sage software guide](/sage).

## What about cost?

- **Accounting software:** Sage 50 starts at $1,448 a year in the US; Sage Accounting starts at $23 CAD a month.
- **Cloud financials:** third-party data puts typical Sage Intacct deployments around $15,000–$60,000 a year plus implementation. See our [Sage Intacct pricing guide](/guides/sage-intacct-pricing).
- **ERP:** quote-based almost everywhere, with implementation often the largest cost.

## Implementation effort compared

| | Accounting software | Cloud financial management | ERP |
|---|---|---|---|
| Typical timeline | Days to weeks | Months (Sage says Intacct typically takes 3–6) | Months to quarters (Sage says standard X3 deployments can go live in as little as 50 working days) |
| Who implements | Usually you | Vendor or certified partner | Vendor or certified partner |
| Data to migrate | Opening balances | Balances, open items, summarized history | All of that plus items, bills of materials, routings, open orders and inventory |
| Biggest risk | Messy starting data | Dimension design | Process redesign and adoption |

## Ten scenarios to script in a demo

Don't let vendors run a generic demo. Ask every shortlisted vendor to walk through **your** scenarios with **your** data shapes:

1. Close a month for two entities, including an intercompany charge and elimination.
2. Produce your board P&L by location and department.
3. Enter, approve and pay a vendor bill with a PO match.
4. Bill a customer with a discount and a multi-month service.
5. Recognize deferred revenue for that customer.
6. Receive inventory into two warehouses and transfer between them.
7. Build an item from a bill of materials (if you manufacture).
8. Revalue a foreign-currency bank account.
9. Show the audit trail for a changed journal entry.
10. Export a report to Excel and refresh it after new postings.

## How to decide

1. Write down the **three problems** you most need to solve.
2. Mark each as **finance** (close, reporting, consolidation) or **operations** (inventory, orders, production).
3. If they're mostly finance, shortlist **cloud financials**. If they're mostly operations, shortlist **ERP**.
4. Run **scripted demos** using your own month-end and order scenarios.
5. Buy for the business you'll be in **three to five years**.

Replacing an end-of-life system? Read our [Dynamics GP end of life guide](/guides/dynamics-gp-end-of-life-alternatives).
`,
    faqs: [
      { q: "What is the difference between ERP and accounting software?", a: "Accounting software records financial transactions and produces statements. ERP runs operations such as inventory, purchasing, orders and production on the same database as finance." },
      { q: "Is Sage Intacct an ERP?", a: "Sage describes Intacct as cloud ERP financial management. It goes deep on finance and adds operations through modules such as Distribution and Manufacturing Operations." },
      { q: "When should a small business move to ERP?", a: "When operational data such as inventory, orders and production becomes the bottleneck, or when you run multiple warehouses or need lot traceability." },
      { q: "Which Sage product is an ERP?", a: "Sage X3, Sage 100 and Sage 300 are ERP systems. Sage Intacct is cloud financial management with operations modules." },
      { q: "How long does an ERP implementation take?", a: "Months to quarters, depending on scope. Sage says standard Sage X3 deployments can go live in as little as 50 working days, while multi-site rollouts take longer." },
    ],
    sources: [SRC.intacct, SRC.intacctOps, SRC.x3, SRC.s100, SRC.accCa, SRC.s50us],
  },
];
