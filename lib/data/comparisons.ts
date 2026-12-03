import type { Comparison } from "@/lib/types";
import { expansionComparisons } from "./comparisons-expansion";

const UPDATED = "2026-11-28";

const baseComparisons: Comparison[] = [
  {
    slug: "sage-50-vs-sage-intacct",
    a: "sage-intacct",
    b: "sage-50",
    title: "Sage Intacct vs Sage 50",
    dek: "Sage's mid-market cloud financials versus its small-business accounting product: when to upgrade.",
    chooseA:
      "Choose Sage Intacct if you run multiple entities, need dimensional reporting, approvals and audit-ready controls, or your close takes too long. Sage positions it for organizations with about $4M+ revenue or 20+ employees.",
    chooseB:
      "Choose Sage 50 if you're a single-entity small business that needs solid inventory and job costing, wants unlimited phone support and published pricing, and closes the books without trouble.",
    winners: { functionality: "a", ease_of_use: "a", value: "b", implementation: "b", support: "tie", integrations: "a", scalability: "a", security: "a", na_fit: "tie" },
    body: `
## Same company, different stages

Sage itself draws the line: Sage 50 is for smaller businesses with simpler accounting, while Sage Intacct is for growing and mid-sized organizations with complex needs. Sage says common reasons to "graduate" to Intacct include deeper financial insight, multiple entities, integration with other systems, stronger controls, and automation.

## Price

| | Sage 50 (US) | Sage Intacct |
|---|---|---|
| Model | Published plans, 1-year commitment | Quoted annual subscription |
| Entry | Pro $132.17/month ($1,448/year) | About $9,000–$13,200/year (reported) |
| Typical | Premium $182.50/month (1 user) | About $15,000–$60,000/year (reported) |
| Implementation | Mostly self-serve | Partner-led, typically 3–6 months |

## Where Sage 50 wins

Lower and predictable cost, strong inventory and job costing for a small business, desktop or cloud-first options, and unlimited phone support included.

## Where Sage Intacct wins

Multi-entity consolidation, dimensional reporting, approval workflows, SOC-audited cloud infrastructure, revenue recognition, AI agents for close and AP, and hundreds of integrations.

## Upgrade triggers

1. A second legal entity or intercompany transactions
2. Board or lender reporting that lives in Excel
3. A close that takes more than two weeks
4. Audit requirements for controls and segregation of duties
5. Subscription revenue that needs ASC 606 schedules
`,
    faqs: [
      { q: "Can I migrate from Sage 50 to Sage Intacct?", a: "Yes. A typical migration moves a simplified chart of accounts, opening balances, open AR/AP and summarized history, usually through Sage or a certified partner." },
      { q: "Is Sage Intacct more expensive than Sage 50?", a: "Yes. Sage 50 Pro is $1,448/year in the US; Sage Intacct is quoted, with reported entry deployments around $9,000–$13,200/year plus implementation." },
    ],
    lastUpdated: UPDATED,
  },
  {
    slug: "dynamics-365-business-central-vs-sage-intacct",
    a: "sage-intacct",
    b: "dynamics-365-business-central",
    title: "Sage Intacct vs Microsoft Dynamics 365 Business Central",
    dek: "Finance-first cloud financials versus Microsoft's published-price ERP.",
    chooseA:
      "Choose Sage Intacct if multi-entity consolidation, dimensional reporting and a fast close are your priorities, especially in nonprofit, healthcare, SaaS or professional services.",
    chooseB:
      "Choose Business Central if you're standardized on Microsoft 365, need inventory and (on Premium) manufacturing, and want published per-user pricing.",
    winners: { functionality: "a", ease_of_use: "a", value: "b", implementation: "tie", support: "a", integrations: "tie", scalability: "a", security: "tie", na_fit: "a" },
    body: `
## The core difference

Business Central is a full ERP for small and mid-sized businesses (financials, sales, purchasing, inventory, projects, and manufacturing on Premium) deeply tied to Microsoft 365. Sage Intacct is finance-first, with stronger multi-entity and dimensional reporting, and handles operations through add-ons such as Distribution and Manufacturing Operations for Sage Intacct (work orders, routings and MRP).

## Pricing

Business Central publishes US prices: **$80 (Essentials)** and **$110 (Premium)** per user per month, paid yearly, plus **$8** Team Members. Sage Intacct is quoted; reported entry deployments run about $9,000–$13,200 a year. For a 10-full-user finance team, Business Central Essentials is $9,600/year in licenses before partner fees.

## Multi-entity and reporting

Intacct's dimensions and automatic intercompany entries make consolidation and slicing results faster. Business Central handles multiple companies but typically needs more configuration or add-ons for complex consolidation.

## Implementation

Both rely on partners. Sage says Intacct projects typically take 3–6 months; Business Central projects commonly run 2–6 months.

## Canada

Both are sold in Canada. Business Central has a Canadian localization with CAD pricing through partners; Intacct lets Canadian entities use CAD as their base currency, with multi-tax for GST/HST and Canada-specific releases.
`,
    faqs: [{ q: "Is Business Central cheaper than Sage Intacct?", a: "License costs are usually lower and published for Business Central. Total cost depends on modules, users and partner fees for both." }],
    lastUpdated: UPDATED,
  },
  {
    slug: "acumatica-vs-sage-intacct",
    a: "sage-intacct",
    b: "acumatica",
    title: "Sage Intacct vs Acumatica",
    dek: "Two cloud systems for mid-sized companies with very different licensing models.",
    chooseA:
      "Choose Sage Intacct if you're finance-led: multi-entity consolidation, dimensional reporting, nonprofit or SaaS revenue needs, and a faster close.",
    chooseB:
      "Choose Acumatica if you need distribution, manufacturing or construction depth and want unlimited users on resource-based pricing.",
    winners: { functionality: "a", ease_of_use: "a", value: "b", implementation: "tie", support: "a", integrations: "a", scalability: "a", security: "a", na_fit: "a" },
    body: `
## Licensing

Acumatica prices by **resources and modules, not users**, so everyone can have access. A partner reports entry General Business Edition subscriptions around **$6,396/year** for up to 10 users and 1,000 monthly transactions. Sage Intacct is quoted by modules, entities and users, with reported entry deployments around **$9,000–$13,200/year**.

## Operations versus finance

Acumatica's industry editions (Distribution, Manufacturing, Construction, Retail-Commerce, Field Service) go deeper into operations. Sage Intacct goes deeper into finance: dimensions, consolidations, revenue recognition and the 2026 AI agents for close and AP.

## Who wins where

- **Nonprofits, healthcare, SaaS, professional services:** Sage Intacct
- **Distributors and manufacturers:** Acumatica
- **Contractors:** both have construction editions; Intacct for finance-led multi-entity contractors, Acumatica for contractors wanting ERP breadth and unlimited users
`,
    faqs: [{ q: "Does Acumatica charge per user?", a: "No. Acumatica prices by resources and modules, so you can add users without per-seat fees." }],
    lastUpdated: UPDATED,
  },
  {
    slug: "quickbooks-online-vs-sage-50",
    a: "sage-50",
    b: "quickbooks-online",
    title: "Sage 50 vs QuickBooks Online",
    dek: "Depth and phone support versus ecosystem and price for US and Canadian small businesses.",
    chooseA: "Choose Sage 50 if inventory, assemblies and job costing matter and you want unlimited phone support, with a desktop option if you prefer.",
    chooseB: "Choose QuickBooks Online if you want a lower price, the largest app ecosystem and the system most bookkeepers already know.",
    winners: { functionality: "a", ease_of_use: "b", value: "b", implementation: "b", support: "a", integrations: "b", scalability: "b", security: "tie", na_fit: "a" },
    body: `
## Price (US, checked November 2026)

| | Sage 50 | QuickBooks Online |
|---|---|---|
| Entry | Pro $132.17/month (1 user, annual commitment) | Simple Start $38/month (1 user) |
| Mid | Premium $182.50/month (1 user; up to 5) | Plus $140/month (5 users) |
| Top | Quantum $271.17/month (1 user; up to 40) | Advanced $340/month (25 users) |

## Where Sage 50 wins

Inventory (FIFO/LIFO, assemblies, serialized tracking), job costing by phase, multiple companies on Premium, and unlimited phone and chat support in every plan. Separate US and Canadian editions include local payroll add-ons.

## Where QuickBooks Online wins

Lower entry price, no annual commitment, a huge app marketplace, native payroll and payments, and accountant familiarity.

## Canada

Both have Canadian editions. Sage 50 Canada starts at $142.25 CAD/month; QuickBooks Online Canada's EasyStart is $30 CAD/month.
`,
    faqs: [{ q: "Is Sage 50 better than QuickBooks for inventory?", a: "Generally yes: Sage 50 offers assemblies, FIFO/LIFO costing and serialized tracking that go beyond QuickBooks Online Plus." }],
    lastUpdated: UPDATED,
  },
  {
    slug: "quickbooks-online-vs-sage-accounting",
    a: "sage-accounting",
    b: "quickbooks-online",
    title: "Sage Accounting vs QuickBooks Online (Canada)",
    dek: "Two popular cloud ledgers for Canadian small businesses, compared on CAD price, users and French support.",
    chooseA: "Choose Sage Accounting if you want unlimited users at a low CAD price, bilingual English/French chat support and GST/HST/PST/QST handling.",
    chooseB: "Choose QuickBooks Online Canada if your bookkeeper uses it or you rely on many third-party apps and native payroll.",
    winners: { functionality: "b", ease_of_use: "a", value: "a", implementation: "a", support: "a", integrations: "b", scalability: "b", security: "tie", na_fit: "a" },
    body: `
## Price (CAD per month, checked November 2026)

| | Sage Accounting | QuickBooks Online Canada |
|---|---|---|
| Entry | Start $23 (1 user) | EasyStart $30 (1 user) |
| Mid | Standard $50 (unlimited users) | Plus $110 (5 users) |
| Upper | Plus $72 (multi-currency, inventory) | Advanced $220 (25 users) |

## Where Sage Accounting wins

Unlimited users from $50 CAD, bilingual interface and support, CRA-ready GST/HST, and no long-term contract.

## Where QuickBooks Online wins

A much larger app ecosystem, more bookkeepers who know it, deeper reporting and project profitability, and native payroll.

## Payroll

Pair Sage Accounting with Sage Payroll ($20 CAD + $4.50 per employee on Essentials) or Wagepoint.
`,
    faqs: [{ q: "Which is cheaper in Canada?", a: "Sage Accounting: Standard with unlimited users is $50 CAD/month versus QuickBooks Online Plus at $110 CAD/month for 5 users." }],
    lastUpdated: UPDATED,
  },
  {
    slug: "netsuite-vs-sage-intacct",
    a: "sage-intacct",
    b: "netsuite",
    title: "Sage Intacct vs NetSuite",
    dek: "Two leading cloud systems for mid-sized companies, built around different problems.",
    chooseA:
      "Choose Sage Intacct if finance is the bottleneck: you run multiple entities, need dimensional reporting and a faster close, and you'd rather pair best-of-breed operational tools than run everything in one ERP.",
    chooseB:
      "Choose NetSuite if operations matter as much as finance: you need multi-location inventory, order management, e-commerce or CRM in the same system, and you're prepared for a longer, costlier implementation.",
    winners: { functionality: "b", ease_of_use: "a", value: "a", implementation: "a", support: "a", integrations: "tie", scalability: "b", security: "a", na_fit: "a" },
    body: `
## The core difference

NetSuite is an ERP: one suite that runs finance, inventory, orders, procurement and (optionally) CRM and e-commerce. Sage Intacct is financial management: it goes deeper on the general ledger, multi-entity consolidation and dimensional reporting, and handles operations through its Distribution and Manufacturing Operations add-on or specialist systems connected by integrations.

## Multi-entity and consolidation

Both handle multiple subsidiaries and currencies. NetSuite OneWorld is built for global, multi-country structures. Sage Intacct is especially strong for US and Canadian groups with frequent intercompany activity, thanks to automatic due-to/due-from entries and consolidation at any level of the entity tree.

## Reporting

Sage Intacct's dimensions (location, department, project, customer, vendor, class and custom dimensions) let finance teams slice results without restructuring the chart of accounts. NetSuite offers segments and saved searches with similar power, but reporting setup typically involves more administration.

## Implementation and cost

Neither vendor publishes prices. In our research, NetSuite projects tend to run longer because they touch more of the business. Sage says Intacct implementations typically take 3–6 months, depending on scope. In both cases, negotiate renewal caps in writing.

## US and Canada

Both support USD and CAD. Sage Intacct customers commonly pair it with Sage HCM or another payroll provider, and Avalara or Sovos for US sales tax. NetSuite customers often use it as the hub for multi-channel order flows across both countries.
`,
    faqs: [
      { q: "Is Sage Intacct cheaper than NetSuite?", a: "Both are quoted, so it depends on modules and users. For finance-only needs, Sage Intacct is often less expensive to implement because the project scope is smaller." },
      { q: "Can Sage Intacct replace NetSuite?", a: "For finance, yes. If you rely on NetSuite's inventory, order management or e-commerce, you would need separate systems alongside Sage Intacct." },
    ],
    lastUpdated: UPDATED,
  },
  {
    slug: "quickbooks-online-vs-sage-intacct",
    a: "quickbooks-online",
    b: "sage-intacct",
    title: "QuickBooks Online vs Sage Intacct",
    dek: "When it's time to move from a small-business ledger to mid-market financials.",
    chooseA:
      "Stay on QuickBooks Online if you have one legal entity, your close takes under a week, and your bookkeeper or CPA handles most of the accounting.",
    chooseB:
      "Move to Sage Intacct if you've added entities, intercompany transactions or a second currency, need approvals and audit trails, or your close regularly takes two weeks or more.",
    winners: { functionality: "b", ease_of_use: "a", value: "a", implementation: "a", support: "b", integrations: "a", scalability: "b", security: "b", na_fit: "b" },
    body: `
## They're built for different stages

QuickBooks Online is the most common starting point for US small businesses, and it's excellent at that job. Sage Intacct is a common next step when a company becomes a group of companies.

## The upgrade triggers we see most often

1. **A second legal entity.** QuickBooks needs a separate company file for each entity, and consolidation happens in spreadsheets.
2. **Intercompany activity.** Manual due-to/due-from entries are slow and error-prone.
3. **Reporting by location, department or project.** Classes and locations only go so far.
4. **Audits and controls.** Approval workflows, segregation of duties and SOC 1 reports become requirements.
5. **Revenue recognition.** Subscription businesses need ASC 606 schedules.

## Cost reality

QuickBooks Online Advanced costs $340/month in the US (checked November 2026). Sage Intacct is a quoted annual subscription plus implementation, so expect a meaningfully larger investment, offset by a faster close and less spreadsheet work.

## Migration

A typical move brings over a simplified chart of accounts, opening balances, open AR/AP and summarized history. Sage says implementations typically take 3–6 months with an experienced partner.
`,
    faqs: [{ q: "Is Sage Intacct an upgrade from QuickBooks Online?", a: "Yes. It's one of the most common destinations for growing companies that outgrow QuickBooks Online, especially multi-entity groups and nonprofits." }],
    lastUpdated: UPDATED,
  },
  {
    slug: "quickbooks-online-vs-xero",
    a: "quickbooks-online",
    b: "xero",
    title: "QuickBooks Online vs Xero",
    dek: "The two most popular small-business ledgers, compared on price, users, payroll and support.",
    chooseA: "Choose QuickBooks Online if your bookkeeper uses it, you want built-in payroll, or you value phone support.",
    chooseB: "Choose Xero if several people need access (unlimited users), you prefer its reconciliation workflow, or you want lower pricing on comparable tiers.",
    winners: { functionality: "a", ease_of_use: "tie", value: "b", implementation: "tie", support: "a", integrations: "a", scalability: "a", security: "tie", na_fit: "a" },
    body: `
## Price (US, monthly, checked November 2026)

| Tier | QuickBooks Online | Xero |
|---|---|---|
| Entry | Simple Start $38 (1 user) | Early $27 (unlimited users, limited invoices and bills) |
| Mid | Essentials $85 (3 users) | Growing $59 (unlimited users) |
| Upper | Plus $140 (5 users) | Established $97 (multi-currency, projects) |

## Users

QuickBooks Online caps users at 1, 3, 5 or 25 depending on the plan. Xero includes unlimited users on every plan, which changes the math for teams of four or more.

## Payroll

QuickBooks Payroll is Intuit's own product. Xero relies on Gusto in the US and third-party apps in Canada.

## Canada

Both work in Canada. QuickBooks Online Canada is a distinct edition with CAD pricing, GST/HST/QST and a French interface. Xero supports Canadian sales tax but needs a separate payroll app.
`,
    faqs: [{ q: "Is Xero cheaper than QuickBooks Online?", a: "On comparable US tiers, yes: Xero Growing is $59/month versus QuickBooks Essentials at $85/month, and Xero includes unlimited users." }],
    lastUpdated: UPDATED,
  },
  {
    slug: "gusto-vs-onpay",
    a: "gusto",
    b: "onpay",
    title: "Gusto vs OnPay",
    dek: "Two of the most popular full-service US payroll providers for small businesses.",
    chooseA: "Choose Gusto if you want a polished all-in-one experience with benefits, onboarding and a large integration catalog.",
    chooseB: "Choose OnPay if you want full-service payroll with multi-state included at a predictable, lower price.",
    winners: { functionality: "a", ease_of_use: "a", value: "b", implementation: "tie", support: "b", integrations: "a", scalability: "a", security: "tie", na_fit: "tie" },
    body: `
## Price for a 10-person team (US, checked November 2026)

- **Gusto Simple:** $49 + (10 × $6) = $109/month (single-state)
- **Gusto Plus:** $80 + (10 × $12) = $200/month (multi-state)
- **OnPay Payroll Essentials:** $49 + (10 × $6) = $109/month, with multi-state included

## Where Gusto wins

Benefits administration, onboarding, a polished employee app and more integrations.

## Where OnPay wins

Price for multi-state employers and responsive support.

## Canada

Neither provider runs Canadian payroll. See our Canadian payroll picks.
`,
    faqs: [{ q: "Is OnPay cheaper than Gusto?", a: "For multi-state employers, usually yes: OnPay includes multi-state in its single plan, while Gusto requires the Plus plan." }],
    lastUpdated: UPDATED,
  },
];

export const comparisons: Comparison[] = [...baseComparisons, ...expansionComparisons];
