import type { Guide } from "@/lib/types";
import { images } from "./images";

/*
 * Buying guides published with the November 2026 catalog expansion. Prices were checked on vendor
 * sites on 2026-11-29; third-party estimates for quote-only products are labeled as estimates.
 */

const D = "2026-11-29";

const SRC = {
  paycor: { label: "Paycor plans and pricing, under 50 employees", url: "https://www.paycor.com/plans-pricing/small-business/" },
  paycorPaychex: { label: "Paychex completes acquisition of Paycor (April 2025)", url: "https://www.paychex.com/newsroom/news-releases/paycor-acquisition-complete" },
  paylocity: { label: "Paylocity products", url: "https://www.paylocity.com/products/" },
  paylocityOutsail: { label: "Outsail: How much does Paylocity cost in 2026?", url: "https://www.outsail.co/post/how-much-does-paylocity-cost-in-2026-pricing" },
  qbPayroll: { label: "QuickBooks payroll pricing (Intuit US)", url: "https://quickbooks.intuit.com/payroll/pricing/" },
  qbPayrollCa: { label: "QuickBooks Payroll (Intuit Canada)", url: "https://quickbooks.intuit.com/ca/payroll/" },
  eh: { label: "Employment Hero Canada pricing", url: "https://employmenthero.com/en-ca/pricing/" },
  ehHr: { label: "Employment Hero HR software for Canadian businesses", url: "https://employmenthero.com/en-ca/products/hr-software/" },
  sagePayrollCa: { label: "Sage Payroll pricing (Sage Canada)", url: "https://www.sage.com/en-ca/sage-business-cloud/payroll/pricing/" },
  sageHrCa: { label: "Sage HR pricing calculator (Sage Canada)", url: "https://www.sage.com/en-ca/sage-business-cloud/hr/pricing/" },
  wagepoint: { label: "Wagepoint pricing", url: "https://wagepoint.com/pricing" },
  cra: { label: "CRA: Payroll deductions and remittances", url: "https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/payroll.html" },
  roe: { label: "Service Canada: Record of Employment", url: "https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-roe.html" },
  qbe: { label: "QuickBooks Desktop Enterprise pricing (Intuit US)", url: "https://quickbooks.intuit.com/desktop/enterprise/pricing/" },
  spectrum: { label: "Trimble Viewpoint Spectrum", url: "https://www.trimble.com/en/products/viewpoint/spectrum" },
  spectrumEst: { label: "ERP Research: Trimble Viewpoint pricing", url: "https://erpresearch.com/erp-add-ons/construction/trimble-viewpoint/pricing" },
  intacctConstruction: { label: "Sage Intacct Construction (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/product-capabilities/extended-capabilities/construction/" },
  s100c: { label: "Sage 100 Contractor (Sage US)", url: "https://www.sage.com/en-us/products/sage-100-contractor/" },
  cre: { label: "Sage 300 Construction and Real Estate (Sage US)", url: "https://www.sage.com/en-us/products/sage-300-construction-and-real-estate/" },
  foundation: { label: "Foundation Software", url: "https://www.foundationsoft.com/" },
  odoo: { label: "Odoo pricing", url: "https://www.odoo.com/pricing" },
  odooUs: { label: "Gigabit: Odoo pricing 2026 (US list prices)", url: "https://gigabit.agency/insights/odoo-pricing/" },
  bc: { label: "Business Central pricing (Microsoft US)", url: "https://www.microsoft.com/en-us/dynamics-365/products/business-central/pricing" },
  b1: { label: "SAP Business One (SAP)", url: "https://www.sap.com/products/erp/business-one.html" },
  b1Est: { label: "ERP Research: SAP Business One pricing", url: "https://erpresearch.com/pricing/sap-business-one" },
  netsuiteEst: { label: "Vendr: NetSuite buyer guide", url: "https://www.vendr.com/buyer-guides/netsuite" },
  intacctPricing: { label: "Sage Intacct pricing FAQ (Sage US)", url: "https://www.sage.com/en-us/sage-business-cloud/intacct/pricing/" },
  acumatica: { label: "Acumatica pricing (Acumatica)", url: "https://www.acumatica.com/acumatica-pricing/" },
};

export const expansionGuides: Guide[] = [
  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "payroll-hcm-software-50-1000-employees",
    title: "Payroll and HCM Software for 50–1,000 Employees: How to Choose in 2026",
    metaTitle: "Best Payroll & HCM Software for Mid-Sized Companies (2026)",
    metaDescription: "Paylocity vs Paycor vs ADP vs Paychex vs Rippling for 50–1,000 employees: what HCM includes, real 2026 pricing, implementation and contract tips.",
    dek: "Somewhere past 50 employees, a payroll app stops being enough. Here's what a mid-market HCM platform should do, what Paylocity, Paycor, Paychex, ADP and Rippling really cost, and how to buy without overpaying.",
    keywords: ["payroll software for mid-sized companies", "hcm software", "paylocity vs paycor", "best payroll for 100 employees", "hcm pricing per employee", "mid-market payroll"],
    topic: "payroll",
    category: "payroll-software",
    market: "US",
    image: images.twoColleagues,
    readMinutes: 11,
    published: D,
    updated: D,
    trending: true,
    keyTakeaways: [
      "Move to an HCM platform when onboarding, time, benefits and compliance outgrow your payroll app, usually between 50 and 100 employees.",
      "Mid-market HCM is priced per employee per month: third-party data puts Paylocity's full suite around $26–$33 PEPM, while Paycor publishes plans only under 50 employees.",
      "Paycor is now part of Paychex (April 2025); Paylocity added spend management by acquiring Airbase (October 2024).",
      "Paycor and Paylocity don't run native Canadian payroll; Rippling runs US and Canadian payroll on one record, so plan Canadian staff before you choose.",
      "Negotiate renewal caps, implementation scope and per-run fees before you sign.",
    ],
    related: ["paylocity", "paycor", "paychex-flex", "adp-run", "rippling", "bamboohr"],
    relatedGuides: ["cross-border-payroll-us-canada", "canada-payroll-2026-cpp-ei-changes", "multi-entity-accounting-consolidation"],
    body: `
## When a payroll app stops being enough

Gusto, OnPay and QuickBooks Payroll are excellent up to a few dozen employees. Somewhere between **50 and 100 employees**, most companies hit the same walls:

- **Onboarding** across several locations needs I-9s, E-Verify, documents and checklists in one place.
- **Time and scheduling** for hourly staff has to flow into payroll without re-keying.
- **Benefits administration** and ACA reporting become a real workload.
- **Managers** need self-service, approvals and reporting, not emails to HR.
- **Leaders** want headcount, turnover and labor-cost analytics.

That's the job of a human capital management (HCM) platform: payroll plus HR, time, benefits and talent on one employee record.

## What a mid-market HCM platform should include

| Capability | Why it matters at 50–1,000 employees |
|---|---|
| Payroll and tax filing | Multi-state filing, garnishments and on-demand pay |
| Core HR | Single employee record, documents, compliance alerts |
| Time and attendance | Schedules, overtime rules and job costing for hourly teams |
| Benefits administration | Open enrollment, carrier feeds and ACA reporting |
| Onboarding | I-9, E-Verify, tax forms and e-signatures before day one |
| Talent | Recruiting, performance, goals and learning |
| Analytics | Turnover, labor cost and headcount dashboards |
| Integrations | General ledger, 401(k), benefits carriers and SSO |

## The shortlist

### Paylocity: broadest modern platform

Paylocity covers payroll, HR, benefits, time, talent and employee experience, and since acquiring **Airbase** in October 2024 it adds bill pay, expense management and corporate cards, plus IT provisioning. Its Community app drives employee adoption in multi-location workforces. Pricing is quoted; third-party data puts payroll and core HR around **$18–$22 per employee per month** and the full suite around **$26–$33**.

### Paycor: transparent and HR-guided

Paycor publishes plans for businesses under 50 employees (**Basic $99/month + $5 per employee** up to **HCM $199 + $12**), adds an HR Support Center and certified HR professionals, and quotes mid-market plans. Paychex completed its acquisition of Paycor on **April 14, 2025**.

### Paychex Flex and ADP: scale and service networks

Paychex Flex and ADP offer the largest service organizations, dedicated specialists and options from very small to enterprise. Both quote pricing. Choose them when a dedicated payroll specialist and national service footprint matter more than a modern interface.

### Rippling: one record for HR, IT and spend

Rippling's platform starts at about **$8 per user per month**, with payroll, benefits, IT and spend quoted as modules. It's the only option on this list that runs **US and Canadian payroll** from one employee record.

## Pricing: what you'll actually pay

| Provider | Model | Typical cost signal |
|---|---|---|
| Paycor | Base + per employee (published under 50 employees) | $99 + $5 to $199 + $12 per month |
| Paylocity | Quoted PEPM | About $18–$33 PEPM depending on modules (estimates) |
| Rippling | Per user platform + quoted modules | From about $8 per user per month, plus modules |
| Paychex Flex, ADP | Quoted | Varies by service tier and modules |

**Example:** at 200 employees, Paylocity's full suite at third-party PEPM estimates works out to roughly **$62,000–$79,000 a year**, before implementation.

Watch for **per-payroll-run fees**, year-end W-2 fees, implementation fees, and module add-ons that weren't in the first quote.

## How to run the evaluation

1. **Write down your top five problems** (for example, multi-state onboarding, scheduling and overtime, benefits enrollment).
2. **Script the demo:** ask every vendor to run the same scenario with your pay rules.
3. **Price the same modules** from each vendor for the same headcount and pay frequency.
4. **Check references** of a similar size and industry.
5. **Plan the go-live** for the start of a quarter, ideally January 1, to avoid mid-year tax reconciliation.

## Contract tips

- Cap renewal increases (for example, at 3%–5% per year) for at least three years.
- Get implementation scope, timeline and fees in the order form.
- Confirm per-run, off-cycle and year-end fees.
- Ask how acquisitions (Paychex–Paycor, Paylocity–Airbase) affect your product roadmap and support model.

## Employees in Canada?

Paycor and Paylocity don't run native Canadian payroll, and ADP sells Canadian payroll as a separate product through ADP Canada. If you have staff in both countries, compare Rippling with a pairing such as a US HCM plus Wagepoint, Sage Payroll or Employment Hero in Canada. Our cross-border payroll guide covers the trade-offs.
`,
    faqs: [
      { q: "What's the difference between payroll software and HCM?", a: "Payroll software pays people and files taxes. HCM adds HR records, onboarding, time, benefits, talent and analytics on one employee record." },
      { q: "How much does HCM software cost per employee?", a: "Mid-market HCM usually costs about $18–$35 per employee per month depending on modules. Paycor publishes plans under 50 employees; Paylocity, ADP and Paychex quote." },
      { q: "When should we switch from Gusto to an HCM platform?", a: "Typically between 50 and 100 employees, or earlier if you run multiple locations with hourly staff, complex benefits or heavy onboarding." },
      { q: "Which HCM handles US and Canadian payroll together?", a: "Rippling runs US and Canadian payroll from one employee record. Paycor and Paylocity are US-focused." },
    ],
    sources: [SRC.paycor, SRC.paycorPaychex, SRC.paylocity, SRC.paylocityOutsail],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "canadian-hr-payroll-software-small-business",
    title: "HR and Payroll Software for Canadian Small Businesses (2026 Guide)",
    metaTitle: "HR & Payroll Software for Canadian Small Business (2026)",
    metaDescription: "Compare Employment Hero, Wagepoint, Sage Payroll and Sage HR, QuickBooks Payroll and Rippling for Canadian SMBs: CRA, T4s, ROEs, Québec and CAD pricing.",
    dek: "Canadian payroll has its own rules: CRA remittances, T4s, ROEs, Revenu Québec and provincial employment standards. Here's how the leading HR and payroll tools for Canadian small businesses compare, with CAD pricing.",
    keywords: ["payroll software canada", "hr software canada", "best payroll for small business canada", "employment hero canada", "humi", "wagepoint vs sage payroll", "t4 roe payroll software"],
    topic: "payroll",
    category: "payroll-software",
    market: "CA",
    image: images.smallTeam,
    readMinutes: 10,
    published: D,
    updated: D,
    trending: true,
    keyTakeaways: [
      "Any Canadian payroll tool must handle CPP, EI and income tax, CRA remittances, T4/T4A slips and Records of Employment; Québec adds Revenu Québec and RL-1 slips.",
      "Wagepoint and Sage Payroll are the lowest-cost payroll for small teams (from about $20 CAD per month plus a per-employee fee).",
      "Employment Hero, which absorbed Humi in 2025, is the most complete HR-plus-payroll platform but has a 10-user minimum on HR plans.",
      "Québec employers on Employment Hero are served by Humi by Employment Hero, which supports French.",
      "Companies with staff in both countries should look at Rippling.",
    ],
    related: ["employment-hero", "wagepoint", "sage-payroll", "sage-hr", "quickbooks-payroll", "rippling"],
    relatedGuides: ["canada-payroll-2026-cpp-ei-changes", "cross-border-payroll-us-canada", "gst-hst-qst-accounting-software-canada"],
    body: `
## What Canadian payroll software must do

Before comparing features, confirm the basics:

- **Calculations:** CPP (including the second tier, CPP2), EI and federal and provincial income tax, updated each January.
- **Remittances:** remit source deductions to the CRA on your remitter schedule; Québec employers also remit to **Revenu Québec**.
- **Year-end slips:** T4 and T4A slips and summaries, plus **RL-1** slips in Québec.
- **Records of Employment (ROEs):** issue ROEs to Service Canada when employees have an interruption of earnings.
- **Provincial standards:** vacation pay, statutory holidays and overtime vary by province.
- **French:** Québec businesses often need a French interface and French employee documents.

Our guide to 2026 CPP and EI changes covers this year's rates and maximums.

## The shortlist at a glance (CAD, November 2026)

| Tool | Best for | Published pricing |
|---|---|---|
| Wagepoint | Simple payroll for small teams | Solo $20/month + $4 per employee; Core $40 + $6 |
| Sage Payroll | Payroll with HR features built in | Essentials $20/month + $4.50 per employee; Standard + $12; Premium + $18 |
| Sage HR | Modular HR alongside any payroll | Core HR + Leave $8 per employee per month; add-ons extra |
| Employment Hero | All-in-one HR, payroll and hiring (10+ employees) | HR plans quoted (10-user minimum); payroll add-on $7 per employee (min $70/month) |
| QuickBooks Payroll Canada | QuickBooks Online users | Core, Premium and Elite priced in CAD on Intuit Canada |
| Rippling | Teams with US and Canadian staff | Platform from about $8 USD per user; payroll quoted |

## Tool by tool

### Wagepoint: simplest payroll

Built for Canadian small businesses with CRA remittances, T4s and ROEs included. Solo suits one pay run a month; Core adds unlimited pay runs and accounting integrations. Choose it when you need payroll, not HR.

### Sage Payroll (and Sage HR): payroll that grows into HR

Sage Payroll Canada handles CRA-compliant payroll with T4s, RL-1s and ROEs, and higher tiers add onboarding, approvals, timesheets, scheduling and expenses. Sage HR is a separate, modular HR system priced per employee. It pairs well with Sage Accounting or Sage 50.

### Employment Hero: the all-in-one

Employment Hero brings HR, payroll, hiring, learning and benefits into one platform built around provincial employment standards, CRA payroll and PIPEDA, and says its support team is 100% Canadian-based. It acquired Humi in 2025; most businesses use the Employment Hero platform, while **Québec businesses are served by Humi by Employment Hero** with French support. HR plans are quoted with a **10-user minimum**, so it fits best from about 10 employees up. Managed Payroll ($30 per employee, $500 minimum) hands processing to a payroll professional.

### QuickBooks Payroll Canada: for QuickBooks users

Sold on its own or connected to QuickBooks Online, with CRA and Revenu Québec e-filing and remittances, T4, T4A and RL-1 slips, and ROE submission. Premium and Elite add next-day deposit and time tracking. Some features may be English-only.

### Rippling: cross-border teams

If you pay staff in both Canada and the US, Rippling runs both payrolls from one employee record. It's more than most purely Canadian small businesses need.

## What a 12-person team pays for payroll alone

| Tool | Monthly (CAD) |
|---|---|
| Sage Payroll Essentials | $74 ($20 + 12 × $4.50) |
| Wagepoint Core | $112 ($40 + 12 × $6) |
| Employment Hero payroll add-on | $84 (12 × $7), plus a quoted HR plan |

Add HR (Sage HR Core at $8 per employee is $96 a month for 12 people) if you need records, leave and onboarding.

## How to choose

1. **Payroll only, under 10 employees:** Wagepoint or Sage Payroll Essentials.
2. **Payroll plus light HR:** Sage Payroll Standard, or Sage Payroll with Sage HR.
3. **HR, payroll and hiring in one platform, 10+ employees:** Employment Hero.
4. **QuickBooks Online is your ledger:** QuickBooks Payroll Canada.
5. **Staff in Canada and the US:** Rippling.

Whatever you pick, start at a quarter boundary (January 1 is ideal), migrate year-to-date totals carefully and test your first ROE before you need it.
`,
    faqs: [
      { q: "What is the cheapest payroll software in Canada?", a: "Among tools we review, Sage Payroll Essentials ($20 CAD/month + $4.50 per employee) and Wagepoint Solo ($20 + $4) have the lowest published prices." },
      { q: "What happened to Humi?", a: "Employment Hero acquired Humi in 2025 and moved to the Employment Hero brand across Canada in September 2025. Humi by Employment Hero still serves existing clients and Québec businesses." },
      { q: "Does payroll software file ROEs?", a: "Wagepoint, Sage Payroll and QuickBooks Payroll Canada produce Records of Employment; QuickBooks submits them electronically to Service Canada. Confirm ROE handling with any provider you shortlist." },
      { q: "Which Canadian payroll software supports Québec?", a: "Sage Payroll (RL-1s), QuickBooks Payroll Canada (Revenu Québec remittances and RL-1s) and Humi by Employment Hero all support Québec employers." },
    ],
    sources: [SRC.eh, SRC.ehHr, SRC.sagePayrollCa, SRC.sageHrCa, SRC.wagepoint, SRC.qbPayrollCa, SRC.cra, SRC.roe],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "construction-accounting-software-pricing",
    title: "Construction Accounting Software Pricing in 2026: What Contractors Really Pay",
    metaTitle: "Construction Accounting Software Pricing (2026 Guide)",
    metaDescription: "Real 2026 pricing for QuickBooks Enterprise, Sage 100 Contractor, Foundation, Trimble Spectrum, Sage Intacct Construction and Sage 300 CRE, plus hidden costs.",
    dek: "Most construction accounting systems don't publish prices. This guide pulls together published list prices and labeled third-party estimates, explains what drives the cost and shows what contractors of different sizes should budget.",
    keywords: ["construction accounting software pricing", "construction erp cost", "viewpoint spectrum pricing", "quickbooks enterprise contractor price", "sage intacct construction cost", "contractor accounting software cost"],
    topic: "industry",
    category: "construction-accounting-software",
    market: "US",
    image: images.constructionTablet,
    readMinutes: 10,
    published: D,
    updated: D,
    keyTakeaways: [
      "QuickBooks Enterprise is the only major construction-capable system with published prices: $2,210–$5,363 a year for one user, before extra users and payroll fees.",
      "Trimble Spectrum, Sage 100 Contractor, Sage 300 CRE, Foundation and Sage Intacct Construction are quoted.",
      "Third-party estimates put Spectrum at about $50–$200 per user per month and Sage Intacct Construction deployments at about $15,000–$60,000+ a year.",
      "Payroll (certified, union, multi-state), users and implementation drive total cost more than the base license.",
      "Budget implementation separately; third-party Sage Intacct data puts it at roughly 1–1.75× first-year software for cloud projects.",
    ],
    related: ["quickbooks-enterprise", "sage-100-contractor", "foundation-software", "viewpoint-spectrum", "sage-intacct-construction", "sage-300-cre"],
    relatedGuides: ["construction-wip-report-guide", "quickbooks-desktop-discontinued-alternatives", "sage-intacct-pricing"],
    body: `
## Why construction software is hard to price

Construction accounting systems price by **users, modules and payroll complexity**, and most vendors quote every deal. Two contractors with the same revenue can pay very different amounts depending on union payroll, service divisions, equipment and how many people need access.

## Published and estimated prices (November 2026)

| System | Pricing model | What we found |
|---|---|---|
| QuickBooks Enterprise (Contractor edition) | Published, per tier | Gold $2,210/yr, Platinum $2,717/yr, Diamond $5,363/yr for 1 user |
| Sage 100 Contractor | Quoted | Package pricing from Sage or a partner |
| Foundation Software | Quoted | Accounting and payroll quoted by modules |
| Trimble Viewpoint Spectrum | Quoted | About $50–$200 per user per month (third-party estimate) |
| Sage Intacct Construction | Quoted | About $15,000–$60,000+ per year for typical deployments (estimate) |
| Sage 300 CRE | Quoted | Modules quoted by Sage partners |

QuickBooks Enterprise adds fees for extra users, hosting and payroll: up to $3 per employee per month for Enhanced Payroll on Gold and Platinum, or $2.50 per employee per pay period for Assisted Payroll on Diamond.

## What drives the cost

1. **Users:** office, project managers and field staff who need approvals or job cost reports.
2. **Payroll complexity:** certified (prevailing wage), union and multi-state payroll push you toward Foundation, Spectrum or Sage options.
3. **Modules:** service management, equipment, estimating, document control and property management.
4. **Entities:** multiple companies or joint ventures favor Sage Intacct Construction's consolidation.
5. **Implementation:** cost codes, open jobs, retainage, WIP setup, payroll history and integrations.
6. **Deployment:** desktop and hosted systems add server or hosting costs; cloud systems bundle them.

## What contractors typically budget

### Small contractors (under $5M revenue, under 25 employees)

QuickBooks Enterprise Contractor edition or Sage 100 Contractor. Expect a few thousand dollars a year in software plus payroll fees. Self-implementation is common, though a construction-savvy accountant pays for itself.

### Growing contractors ($5M–$50M)

Sage 100 Contractor, Foundation, Spectrum or Sage Intacct Construction. Expect five-figure annual software costs and a partner- or vendor-led implementation measured in months.

### Mid-sized and multi-entity contractors ($50M+)

Sage Intacct Construction, Spectrum, Sage 300 CRE or Trimble Vista. Expect larger subscriptions, multi-month implementations and integrations with project management (Procore or Trimble).

## Hidden costs to ask about

- Per-employee payroll and year-end form fees
- Hosting for desktop products
- Integrations with Procore, Autodesk or estimating tools
- Data conversion for open jobs, retainage and payroll history
- Training for project managers, not just accounting
- Renewal increases after year one

## How to get comparable quotes

Send every vendor the same profile: revenue, employees by type (office, field, union), number of entities, open jobs, modules needed and integrations. Ask for software, implementation and annual support as separate lines, plus a three-year total.

## Bottom line

If you're a small US contractor on QuickBooks, Enterprise's Contractor edition is the lowest-friction upgrade. Once WIP, union payroll or multiple entities dominate, budget for a true construction system and compare Sage Intacct Construction, Spectrum, Foundation and Sage 100 Contractor on a three-year total cost basis.
`,
    faqs: [
      { q: "How much does construction accounting software cost?", a: "From about $2,210 a year for one user on QuickBooks Enterprise Gold to tens of thousands of dollars a year for cloud construction ERPs such as Sage Intacct Construction or Trimble Spectrum, plus implementation." },
      { q: "Why don't construction software vendors publish prices?", a: "Prices depend on users, payroll complexity, modules and implementation scope, so most vendors quote each deal." },
      { q: "What is the cheapest construction accounting software?", a: "Among systems built for contractors, QuickBooks Enterprise's Contractor edition has the lowest published entry price. Sage 100 Contractor is a common next step." },
    ],
    sources: [SRC.qbe, SRC.spectrum, SRC.spectrumEst, SRC.intacctConstruction, SRC.s100c, SRC.cre, SRC.foundation],
  },

  // ─────────────────────────────────────────────────────────────────────────────
  {
    slug: "erp-pricing-small-midsize-business",
    title: "ERP Pricing for Small and Midsize Businesses (2026): Odoo, Business Central, Acumatica, SAP Business One, NetSuite and Sage",
    metaTitle: "ERP Pricing 2026: What SMB ERP Really Costs",
    metaDescription: "Compare 2026 ERP pricing for Odoo, Business Central, Acumatica, SAP Business One, NetSuite, Sage Intacct and Sage X3, with a worked 20-user example.",
    dek: "ERP pricing ranges from a few hundred dollars a month to six figures a year. Here's how each major small and midsize ERP charges, what 20 users actually cost and where implementation fits in.",
    keywords: ["erp pricing", "erp cost for small business", "odoo vs business central pricing", "sap business one cost", "netsuite cost", "how much does erp cost"],
    topic: "erp",
    category: "erp-software",
    market: "ALL",
    image: images.warehouseAisle,
    readMinutes: 11,
    published: D,
    updated: D,
    keyTakeaways: [
      "Odoo and Microsoft Dynamics 365 Business Central publish per-user prices; NetSuite, SAP Business One, Sage Intacct and Sage X3 are quoted.",
      "For 20 users, software alone ranges from about $7,500 a year (Odoo Standard) to $40,000+ (NetSuite estimate).",
      "Acumatica prices by resources rather than users, which favors companies with many occasional users.",
      "Implementation often equals or exceeds first-year software for quoted ERPs.",
      "Compare three-year total cost of ownership, not year-one license prices.",
    ],
    related: ["odoo", "dynamics-365-business-central", "acumatica", "sap-business-one", "netsuite", "sage-intacct", "sage-x3"],
    relatedGuides: ["erp-vs-accounting-software", "sage-intacct-pricing", "dynamics-gp-end-of-life-alternatives", "outgrowing-quickbooks"],
    body: `
## Four ways ERP vendors charge

1. **Per user, published:** Odoo and Business Central list a price per user per month.
2. **Base plus users, quoted:** NetSuite charges a base license plus full and limited users and modules.
3. **Per user type, partner-quoted:** SAP Business One prices Professional and Limited users through partners.
4. **By resources or modules:** Acumatica prices by modules and transaction volume, with unlimited users.

Sage Intacct (finance-first) and Sage X3 (manufacturing and distribution) are quoted by modules and users.

## Prices at a glance (November 2026)

| ERP | Model | Price signal |
|---|---|---|
| Odoo | Per user, all apps | $31.10 (Standard) or $61.00 (Custom) per user per month, billed yearly (US list) |
| Business Central | Per user | Essentials $80, Premium $110 per user per month; Team Members $8 |
| Acumatica | Resource-based | Entry about $6,396/year; small businesses with modules about $12,000–$25,000/year (estimates) |
| SAP Business One | Partner-quoted per user | Professional cloud users about $91–$188 per month (estimate) |
| NetSuite | Base + users, quoted | About $999/month base plus $129–$199 per full user (estimate) |
| Sage Intacct | Modules, quoted | Entry about $9,000–$13,200/year; typical $15,000–$60,000/year (estimate) |
| Sage X3 | Users and modules, quoted | About $100–$200+ per user per month (estimate) |

## Worked example: a 20-user distributor

Software only, per year, using the figures above:

| ERP | Calculation | Annual software |
|---|---|---|
| Odoo Standard | 20 × $31.10 × 12 | $7,464 |
| Odoo Custom (multi-company, Studio) | 20 × $61.00 × 12 | $14,640 |
| Business Central Essentials | 20 × $80 × 12 | $19,200 |
| Business Central Premium (manufacturing) | 20 × $110 × 12 | $26,400 |
| SAP Business One (Professional cloud) | 20 × $91–$188 × 12 | $21,840–$45,120 |
| NetSuite | $999 × 12 + 20 × $129–$199 × 12 | $42,948–$59,748 |

Acumatica's resource-based model doesn't map neatly to 20 users; get a quote based on your modules and transaction volume. Sage Intacct and Sage X3 are quoted by module.

## Don't forget implementation

For quoted ERPs, implementation commonly equals or exceeds first-year software; third-party Sage Intacct data, for example, puts it at roughly 1–1.75× the first-year subscription. Odoo's Success Packs and Business Central's partner model can be cheaper for small rollouts, but scope discipline matters more than the vendor.

Build your budget from four lines: software subscriptions, implementation and data migration, integrations, and training and ongoing support. Ask every vendor or partner to quote them separately.

## Which ERP for which company

- **Lowest cost, broadest apps:** Odoo.
- **Microsoft 365 shops with published pricing:** Business Central.
- **Many users, unlimited-user licensing:** Acumatica.
- **Distribution and light manufacturing via partners, or an SAP parent:** SAP Business One.
- **Multi-entity, multi-channel growth:** NetSuite.
- **Finance-first, multi-entity close:** Sage Intacct.
- **Process manufacturing and multi-site operations:** Sage X3.

## Negotiation checklist

1. Compare three-year totals including implementation.
2. Cap renewal increases in writing.
3. Price add-on modules you'll need in year two now.
4. Ask for limited or light user pricing for occasional users.
5. Get a fixed-scope implementation statement of work.
`,
    faqs: [
      { q: "How much does ERP cost for a small business?", a: "From under $10,000 a year in software for 20 users on Odoo Standard to $40,000+ on NetSuite (estimate), plus implementation that often matches first-year software." },
      { q: "Which ERPs publish their prices?", a: "Odoo and Microsoft Dynamics 365 Business Central publish per-user prices. NetSuite, SAP Business One, Acumatica, Sage Intacct and Sage X3 are quoted." },
      { q: "Is Odoo really cheaper than NetSuite?", a: "On software, yes, often by a factor of five or more for the same user count. Total cost depends on implementation, and NetSuite offers deeper multi-entity finance." },
    ],
    sources: [SRC.odoo, SRC.odooUs, SRC.bc, SRC.acumatica, SRC.b1, SRC.b1Est, SRC.netsuiteEst, SRC.intacctPricing],
  },
];
