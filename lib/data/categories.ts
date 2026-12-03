import type { Category } from "@/lib/types";
import { images } from "./images";

const UPDATED = "2026-11-29";

const accountingGuide = `
## What accounting software should do for you

At minimum, accounting software should keep a double-entry ledger, connect to your bank, send invoices, track bills and produce the three statements your lender and tax preparer need: the income statement, balance sheet and cash flow statement. Everything beyond that (inventory, projects, multi-entity, revenue recognition) is where products start to separate.

## Small-business ledger or mid-market financials?

The biggest mistake buyers make is comparing products from two different tiers.

- **Small-business ledgers** (QuickBooks Online, Xero, Zoho Books, FreshBooks, Wave, Sage Accounting) cost tens to a few hundred dollars a month, are self-serve, and work best for a single legal entity.
- **Mid-market financial systems** (Sage Intacct, NetSuite, Business Central, Acumatica) are quoted annually, implemented by partners, and built for multiple entities, approvals, audits and dimensional reporting.

A useful rule: if you have one entity and your close takes under a week, stay in the first group. If you have two or more entities, intercompany activity, or a close that takes two weeks or more, start evaluating the second group.

## Must-have features

1. **Bank feeds and reconciliation** with rules that learn.
2. **Accounts receivable**: invoices, online payments, reminders.
3. **Accounts payable**: bill capture, approvals, scheduled payments.
4. **Sales tax**: US sales tax automation, or GST/HST/PST/QST for Canada.
5. **Reporting**: customizable P&L by class, location or department.
6. **Accountant access** without sharing passwords.

## Nice-to-haves that become must-haves as you grow

- Inventory and purchase orders
- Project and job costing
- Multi-currency (essential for USD/CAD businesses)
- Multi-entity consolidation
- Revenue recognition (ASC 606) for subscription businesses
- Approval workflows and audit trails

## How pricing works

Small-business products are usually **tiered monthly subscriptions** with user limits (QuickBooks Online caps users at 1, 3, 5 or 25) or unlimited users (Xero). Watch for add-on costs: payroll, payments processing (typically around 3% per card transaction), and app subscriptions.

Mid-market systems are **quoted annual subscriptions** priced by modules, entities and users, plus a one-time implementation fee from the vendor or a partner. Always ask for renewal caps in writing.

## US considerations

- Sales tax nexus rules differ by state; products integrate with Avalara or have built-in automation.
- 1099-NEC reporting for contractors.
- GAAP reporting and, for SaaS, ASC 606 revenue recognition.
- Lenders and auditors may ask for SOC 1 reports from your vendor.

## Canadian considerations

- GST/HST, PST and QST support, including input tax credits.
- CRA filing reports and support for Canadian bank feeds.
- CAD billing (some vendors bill Canadians in USD; check before you buy).
- French-language interface if you operate in Québec.
- Payroll is often a separate product; Canadian payroll needs CRA remittances, T4s and ROEs.

## Questions to ask every vendor

1. What will we pay in year one and at renewal, including add-ons?
2. How many users are included, and what does each extra user cost?
3. How do we migrate our history, and who does it?
4. Do you support our second currency and our sales tax jurisdictions?
5. Can our accountant access the books for free?
6. What happens to our data if we leave?

## Red flags

- Introductory pricing without a stated renewal price
- No export of your full general ledger
- Per-user pricing that makes it expensive to give staff read-only access
- Implementation partners without references in your industry
`;

const erpGuide = `
## ERP versus accounting software

An ERP runs operations as well as finance: inventory, purchasing, orders, manufacturing, and sometimes CRM and e-commerce, all on one database. If your pain is in the warehouse or on the shop floor, you need an ERP. If your pain is the month-end close and consolidated reporting, a financial management system such as Sage Intacct may be the better (and faster) fit.

## The four shortlist questions

1. **What do you make or move?** Manufacturers need BOMs, routings and MRP. Distributors need multi-location inventory and order management.
2. **How many entities and currencies?** USD/CAD groups need native multi-currency and consolidation.
3. **Who will implement it?** Your partner matters as much as the product.
4. **How will licensing scale?** Per-user (Business Central, NetSuite) versus resource-based (Acumatica) changes your three-year cost.

## Typical timelines

Cloud ERP projects for mid-sized companies usually take 3–9 months. Budget for data migration, integrations, training and a period of parallel running.

## Canadian considerations

Confirm Canadian localizations (GST/HST/QST, CAD reporting), French-language support for Québec operations, and partner coverage in your province.
`;

const payrollGuide = `
## What full-service payroll includes

Full-service payroll calculates pay and deductions, pays employees by direct deposit, files and remits payroll taxes, and produces year-end forms. In the US that means federal, state and local taxes and W-2s/1099s. In Canada it means CPP/QPP, EI and income tax source deductions remitted to the CRA (and Revenu Québec), plus T4s and Records of Employment.

## US payroll: what to compare

- **Base fee plus per-person fee.** Gusto and OnPay publish prices; ADP and Paychex quote.
- **Multi-state support.** Included on some plans, an upgrade on others.
- **Benefits.** Health insurance, 401(k) and workers' comp integration.
- **Time tracking and PTO.** Built in or via add-on.

## Canadian payroll: what to compare

- **CRA remittances and year-end slips** (T4, T4A, RL-1 in Québec).
- **Records of Employment** submitted electronically.
- **Provincial rules** for vacation pay, statutory holidays and overtime.
- **CAD pricing** and Canadian support hours.

## Employees in both countries

Most small-business payroll tools are single-country. If you employ people in both the US and Canada, either run two providers or choose a platform that supports both, such as Rippling.
`;

const hrGuide = `
## What an HRIS should handle

An HRIS is your system of record for employees: personal data, job and pay history, documents, time off and reporting. Good systems add onboarding, performance reviews and engagement surveys.

## Choosing between HR suites and payroll-first tools

Payroll-first platforms (Gusto, Rippling) include HR features. Dedicated HRIS products (BambooHR, HiBob) offer deeper HR workflows and integrate with payroll. Companies with Canadian staff should check that the payroll side covers Canada.

## Privacy considerations

Employee data is sensitive. Look for role-based permissions, audit logs, SOC 2 reports, and clear data-residency answers. Canadian employers should confirm how the vendor supports PIPEDA and, in Québec, Law 25 obligations.
`;

const constructionGuide = `
## Why contractors need construction-specific accounting

General ledgers don't understand retainage, progress billing, change orders, committed costs or work-in-progress schedules. Construction accounting software tracks every cost against a job and cost code, so you can see margin while the job is still running, not after it closes.

## Must-have features

- Job costing by cost code and cost type
- Committed costs from subcontracts and purchase orders
- AIA-style progress billing and retainage
- WIP reporting for sureties and lenders
- Certified and union payroll (often through an integrated provider)
- Integration with field tools such as Procore

## Cloud versus on-premises

Many established contractors still run on-premises systems. Cloud systems such as Sage Intacct Construction and Acumatica Construction Edition give project managers real-time access from the field and remove server maintenance.

## Canadian considerations

Confirm support for provincial holdback rules, GST/HST on progress billings, and Canadian payroll requirements for trades.
`;

const nonprofitGuide = `
## What makes nonprofit accounting different

Nonprofits must track restricted and unrestricted funds, grants with their own reporting periods, and functional expenses (program, management and general, fundraising). Fund accounting systems do this natively; small-business ledgers rely on classes and workarounds.

## When QuickBooks Online is enough

Small nonprofits with a few restricted grants can manage in QuickBooks Online or Xero using classes or tracking categories, especially with nonprofit discounts.

## When to move to dedicated fund accounting

Consider Sage Intacct or Blackbaud Financial Edge NXT when grant reporting takes days each month, auditors ask for detailed fund schedules, or you operate multiple related entities.

## US and Canadian reporting

US nonprofits prepare the Form 990 and may face Single Audit requirements for federal awards. Canadian charities file the T3010 with the CRA. Your system should produce the schedules each return needs.
`;

export const categories: Category[] = [
  {
    slug: "accounting-software",
    name: "Accounting Software",
    shortName: "Accounting",
    group: "finance",
    icon: "Calculator",
    description: "General ledgers, invoicing, bills and financial reporting for small and mid-sized businesses.",
    intro:
      "We compared the accounting systems US and Canadian businesses actually shortlist, from free tools for freelancers to multi-entity financial management. Every product is scored on the same nine criteria, and prices are shown in USD or CAD with the date we last checked them.",
    seoTitle: `Best Accounting Software of 2026: Compared for US & Canada`,
    seoDescription:
      "We compared 13 accounting systems for US and Canadian businesses, from QuickBooks Online and Xero to Sage Intacct, with real USD and CAD pricing and picks.",
    topPicks: [
      { label: "Best for most small businesses", product: "quickbooks-online" },
      { label: "Best for multi-entity mid-sized companies", product: "sage-intacct" },
      { label: "Best value", product: "zoho-books" },
      { label: "Best for teams that need unlimited users", product: "xero" },
      { label: "Best for service businesses", product: "freshbooks" },
      { label: "Best for inventory and job costing", product: "sage-50" },
      { label: "Best free option", product: "wave" },
      { label: "Best desktop upgrade for QuickBooks users", product: "quickbooks-enterprise" },
    ],
    awards: [
      {
        label: "Best for Multi-Entity Finance",
        product: "sage-intacct",
        why: "Sage Intacct scored highest in our functionality, scalability and security criteria thanks to dimensional reporting and native multi-entity consolidation with automatic intercompany entries.",
        whoFor: "Mid-sized companies with two or more legal entities, nonprofits with fund reporting, and SaaS companies needing ASC 606 revenue recognition.",
      },
      {
        label: "Best for Most Small Businesses",
        product: "quickbooks-online",
        why: "QuickBooks Online combines the largest integration ecosystem with the deepest accountant familiarity in the US, plus a dedicated Canadian edition.",
        whoFor: "Owner-led businesses that work with an outside bookkeeper or CPA.",
      },
      {
        label: "Best Value",
        product: "zoho-books",
        why: "Zoho Books delivers workflow automation, multi-currency and inventory at a fraction of the price of comparable plans elsewhere, plus a free tier.",
        whoFor: "Cost-conscious small businesses, especially those already on Zoho CRM.",
      },
    ],
    pricingExplainer:
      "Small-business ledgers charge a monthly subscription by tier, from free (Wave, Zoho Books Free) to $340/month (QuickBooks Online Advanced). Mid-market systems like Sage Intacct and NetSuite are quoted annually and add a one-time implementation fee.",
    buyersGuide: accountingGuide,
    faqs: [
      { q: "What is the best accounting software for small businesses in 2026?", a: "For most US small businesses, QuickBooks Online is the safest default because of its ecosystem and accountant familiarity. Zoho Books is the best value, and Xero is best when many people need access." },
      { q: "What accounting software do mid-sized companies use?", a: "Mid-sized and multi-entity companies typically move to Sage Intacct, NetSuite, Microsoft Dynamics 365 Business Central or Acumatica." },
      { q: "What's the best accounting software in Canada?", a: "QuickBooks Online Canada, Xero and Sage Accounting all handle GST/HST well. See our Canada-specific rankings for CAD pricing and Québec considerations." },
      { q: "How much should accounting software cost?", a: "Small businesses typically pay $20–$140 per month. Mid-market systems are quoted annually and usually include implementation fees." },
      { q: "Do you get paid by the vendors you rank?", a: "We may earn a commission when you visit some vendors through our links. It never affects our scores or rankings. See How We Make Money." },
    ],
    comparisons: ["netsuite-vs-sage-intacct", "quickbooks-online-vs-sage-intacct", "sage-50-vs-sage-intacct", "quickbooks-online-vs-sage-50", "quickbooks-online-vs-xero", "quickbooks-online-vs-sage-accounting"],
    guides: ["sage-vs-quickbooks", "outgrowing-quickbooks", "chart-of-accounts-guide", "cash-vs-accrual-accounting", "accounts-payable-automation", "gst-hst-qst-accounting-software-canada"],
    image: images.reportCharts,
    canada: {
      intro:
        "Running a business in Canada changes what good accounting software looks like: GST/HST (and PST or QST), CRA reporting, CAD billing, and in Québec, French-language support. These are the products we'd shortlist for Canadian small and mid-sized businesses, with CAD prices where vendors publish them.",
      topPicks: [
        { label: "Best for most Canadian small businesses", product: "quickbooks-online" },
        { label: "Best bilingual GST/HST bookkeeping", product: "sage-accounting" },
        { label: "Best for USD and CAD billing", product: "xero" },
        { label: "Best for inventory with T4 payroll", product: "sage-50" },
        { label: "Best for Canadian mid-sized groups", product: "sage-intacct" },
        { label: "Best free option", product: "wave" },
      ],
      guide: `
## What Canadian businesses should check

- **Sales tax:** GST/HST everywhere, PST in British Columbia, Saskatchewan and Manitoba, and QST in Québec. Your software should track input tax credits and produce return-ready reports.
- **CAD billing:** some vendors bill Canadian customers in USD. Check the currency before you compare prices.
- **French interface:** required for many Québec businesses under Bill 96 obligations for workplace software.
- **Payroll:** Canadian payroll (CRA remittances, T4s, ROEs) is usually a separate product. See our Canadian payroll picks.
- **Cross-border:** if you sell into the US, make sure multi-currency is included in your plan.
`,
      faqs: [
        { q: "Is QuickBooks Online available in Canada?", a: "Yes. QuickBooks Online Canada is a separate edition with CAD pricing, GST/HST and QST support, and a French interface." },
        { q: "Is Sage Accounting good for Canadian businesses?", a: "Yes. It's built around Canadian sales tax and is a solid, simple choice for small businesses that mainly need invoicing, bank feeds and GST/HST." },
      ],
    },
    lastUpdated: UPDATED,
  },
  {
    slug: "erp-software",
    name: "ERP Software",
    shortName: "ERP",
    group: "operations",
    icon: "Buildings",
    description: "Cloud ERP for growing companies that need finance, inventory, orders and manufacturing in one system.",
    intro:
      "We compared the cloud ERP systems mid-sized US and Canadian companies shortlist most often. Scores reflect functional depth, licensing, implementation risk and North American fit.",
    seoTitle: "Best ERP Software of 2026 for US & Canadian Companies",
    seoDescription: "NetSuite, Sage Intacct, Business Central, Acumatica, Odoo, SAP Business One and Sage X3 compared on licensing, implementation and North American fit.",
    topPicks: [
      { label: "Best all-in-one cloud ERP", product: "netsuite" },
      { label: "Best for finance-led, multi-entity companies", product: "sage-intacct" },
      { label: "Best published pricing", product: "dynamics-365-business-central" },
      { label: "Best unlimited-user licensing", product: "acumatica" },
      { label: "Best for process manufacturing", product: "sage-x3" },
      { label: "Best for multi-currency groups (hosted)", product: "sage-300" },
      { label: "Best for US distributors (on-premises)", product: "sage-100" },
      { label: "Best value all-in-one suite", product: "odoo" },
      { label: "Best partner-led ERP for distributors", product: "sap-business-one" },
    ],
    awards: [
      { label: "Best All-in-One Cloud ERP", product: "netsuite", why: "NetSuite has the broadest single-suite coverage across finance, inventory, orders and CRM.", whoFor: "Product companies and distributors planning to scale across channels and countries." },
      { label: "Best for Finance-Led Companies", product: "sage-intacct", why: "When finance and consolidation are the priority, Sage Intacct delivers faster closes with less implementation risk than a full ERP.", whoFor: "Service, nonprofit, healthcare and SaaS organizations with multiple entities." },
      { label: "Best Value ERP", product: "dynamics-365-business-central", why: "Published per-user pricing and Microsoft 365 integration make Business Central easy to budget and adopt.", whoFor: "Microsoft-centric distributors and light manufacturers." },
      { label: "Best Low-Cost All-in-One Suite", product: "odoo", why: "Every Odoo app (accounting, inventory, manufacturing, CRM, eCommerce and more) for $31.10 per user per month in the US, billed yearly, with a free single-app plan.", whoFor: "Growing product companies that want one system on a tight budget and can run a disciplined implementation." },
    ],
    pricingExplainer:
      "ERP pricing combines subscription licenses (per user or per resource) with implementation services. Business Central and Odoo publish per-user prices; NetSuite, Sage Intacct, Acumatica, SAP Business One and Sage X3 are quoted.",
    buyersGuide: erpGuide,
    faqs: [
      { q: "What is the best ERP for a mid-sized company?", a: "It depends on your operations. NetSuite is the strongest all-in-one cloud ERP; Business Central offers transparent pricing; Acumatica suits companies that want unlimited users; Sage Intacct is best when finance is the priority." },
      { q: "How long does an ERP implementation take?", a: "Most mid-market cloud ERP projects take 3–9 months." },
      { q: "What is the cheapest ERP for a small business?", a: "Odoo has the lowest published price among the ERPs we review: $31.10 per user per month for all apps (US, billed yearly), plus a free single-app plan. Implementation is extra." },
    ],
    comparisons: ["netsuite-vs-sage-intacct", "dynamics-365-business-central-vs-sage-intacct", "acumatica-vs-sage-intacct", "netsuite-vs-odoo"],
    guides: ["best-erp-for-small-business", "erp-pricing-small-midsize-business", "erp-vs-accounting-software", "manufacturing-accounting-erp-software", "outgrowing-quickbooks"],
    image: images.financeMeeting,
    lastUpdated: UPDATED,
  },
  {
    slug: "payroll-software",
    name: "Payroll Software",
    shortName: "Payroll",
    group: "people",
    icon: "Money",
    description: "Full-service payroll for US and Canadian employers, from tax filing to year-end forms.",
    intro:
      "We compared full-service payroll providers on accuracy, tax filing coverage, price transparency and support. US and Canadian payroll are different products, so we flag which countries each provider covers.",
    seoTitle: "Best Payroll Software of 2026: US & Canada Compared",
    seoDescription: "Gusto, OnPay, QuickBooks Payroll, Paycor, Paylocity, Rippling, ADP, Paychex and Wagepoint compared with real USD and CAD pricing, tax filing and support.",
    topPicks: [
      { label: "Best for US small businesses", product: "gusto" },
      { label: "Best value full-service payroll", product: "onpay" },
      { label: "Best for US and Canadian employees", product: "rippling" },
      { label: "Best for Canadian small businesses", product: "wagepoint" },
      { label: "Best big-name provider", product: "adp-run" },
      { label: "Best for QuickBooks Online users", product: "quickbooks-payroll" },
      { label: "Best payroll plus HR for growing teams", product: "paycor" },
      { label: "Best HCM for mid-sized companies", product: "paylocity" },
    ],
    awards: [
      { label: "Best for US Small Businesses", product: "gusto", why: "Gusto combines automatic tax filings, benefits and onboarding with the easiest interface we evaluated.", whoFor: "US businesses with 1–100 employees running payroll themselves." },
      { label: "Best Value Payroll", product: "onpay", why: "One plan with multi-state payroll included at $49/month plus $6 per worker.", whoFor: "Price-conscious US small businesses." },
      { label: "Best for Cross-Border Teams", product: "rippling", why: "Rippling runs US and Canadian payroll from one employee record.", whoFor: "Companies with staff in both countries." },
      { label: "Best for Mid-Sized Companies", product: "paylocity", why: "Payroll, HR, benefits, time, talent and an employee community app on one platform, now extended into spend management through Airbase.", whoFor: "US employers with 50–1,000+ employees, especially multi-location hourly workforces." },
    ],
    pricingExplainer:
      "Most small-business payroll uses a monthly base fee plus a per-person fee. Gusto starts at $49 + $6/person, OnPay at $49 + $6/worker, QuickBooks Payroll at $50 + $7/employee, Paycor at $99 + $5/employee (under 50 employees) and Wagepoint at $20 CAD + $4/employee. ADP, Paychex and Paylocity quote by headcount.",
    buyersGuide: payrollGuide,
    faqs: [
      { q: "What's the best payroll software for small businesses?", a: "Gusto for most US small businesses, OnPay for the best value, and Wagepoint for Canadian small businesses." },
      { q: "Can one payroll provider pay US and Canadian employees?", a: "Few small-business tools do. Rippling supports both countries from one platform." },
    ],
    comparisons: ["gusto-vs-onpay", "gusto-vs-quickbooks-payroll", "paycor-vs-paylocity"],
    guides: ["payroll-hcm-software-50-1000-employees", "1099-threshold-2026", "canadian-hr-payroll-software-small-business", "cross-border-payroll-us-canada"],
    image: images.twoColleagues,
    canada: {
      intro:
        "Canadian payroll means CRA remittances, CPP/QPP and EI, provincial employment standards, T4s and Records of Employment. These providers handle Canadian payroll, with CAD pricing where published.",
      topPicks: [
        { label: "Best for Canadian small businesses", product: "wagepoint" },
        { label: "Best payroll plus HR bundle", product: "sage-payroll" },
        { label: "Best for US and Canadian teams", product: "rippling" },
        { label: "Best HR and payroll platform (10+ employees)", product: "employment-hero" },
        { label: "Best for QuickBooks Online users", product: "quickbooks-payroll" },
      ],
      guide: `
## What Canadian payroll software must do

- Calculate and remit CPP/QPP, EI and income tax to the CRA (and Revenu Québec for Québec employees)
- Produce T4, T4A and RL-1 slips at year-end
- Submit Records of Employment electronically
- Apply provincial rules for vacation pay, statutory holidays and overtime
- Pay employees by direct deposit in CAD
`,
      faqs: [
        { q: "Does Gusto work in Canada?", a: "No. Gusto runs US payroll only. Canadian employers can use Wagepoint, Sage Payroll, QuickBooks Payroll Canada or Employment Hero, or Rippling for cross-border teams." },
        { q: "What happened to Humi?", a: "Employment Hero acquired Humi in 2025 and moved to the Employment Hero brand across Canada in September 2025. Humi by Employment Hero still serves existing clients and Québec businesses." },
      ],
    },
    lastUpdated: UPDATED,
  },
  {
    slug: "hr-software",
    name: "HR Software",
    shortName: "HR",
    group: "people",
    icon: "UsersThree",
    description: "HRIS platforms for employee records, onboarding, time off and performance.",
    intro: "We compared HR platforms that small and mid-sized US and Canadian employers use as their system of record for people data.",
    seoTitle: "Best HR Software of 2026 for US & Canadian Employers",
    seoDescription: "BambooHR, Rippling, HiBob, Paylocity, Paycor, Employment Hero and Gusto compared on usability, onboarding, performance tools and Canadian support.",
    topPicks: [
      { label: "Best for usability", product: "bamboohr" },
      { label: "Best all-in-one HR and payroll", product: "rippling" },
      { label: "Best for distributed mid-sized teams", product: "hibob" },
      { label: "Best modular HR for small teams", product: "sage-hr" },
      { label: "Best HR for very small US businesses", product: "gusto" },
      { label: "Best HCM for mid-sized US employers", product: "paylocity" },
      { label: "Best HR and payroll for Canadian SMBs", product: "employment-hero" },
    ],
    awards: [
      { label: "Best HRIS for Usability", product: "bamboohr", why: "BambooHR scored highest on ease of use, which drives manager and employee adoption.", whoFor: "Companies replacing HR spreadsheets." },
      { label: "Best All-in-One Platform", product: "rippling", why: "One employee record powers HR, payroll, IT and spend.", whoFor: "Growing companies consolidating tools." },
      { label: "Best for Canadian SMBs", product: "employment-hero", why: "HR, payroll, onboarding and hiring built around provincial employment standards, CRA payroll and PIPEDA, with a Canadian-based support team.", whoFor: "Canadian businesses with 10–500 employees." },
    ],
    pricingExplainer: "HR platforms usually charge per employee per month, often quoted. Rippling starts at about $8 per user before modules.",
    buyersGuide: hrGuide,
    faqs: [
      { q: "What's the easiest HR software to use?", a: "BambooHR consistently stands out for usability among managers and HR generalists." },
      { q: "What's the best HR software for Canadian small businesses?", a: "Employment Hero is the most complete HR-plus-payroll platform for Canadian businesses with 10 or more employees; smaller teams often pair Sage HR with Sage Payroll or Wagepoint." },
    ],
    comparisons: ["paycor-vs-paylocity"],
    guides: ["payroll-hcm-software-50-1000-employees", "canadian-hr-payroll-software-small-business", "cross-border-payroll-us-canada"],
    image: images.smallTeam,
    lastUpdated: UPDATED,
  },
  {
    slug: "construction-accounting-software",
    name: "Construction Accounting Software",
    shortName: "Construction",
    group: "industry",
    icon: "HardHat",
    description: "Job costing, progress billing, WIP and payroll built for contractors.",
    intro:
      "We compared construction accounting systems for general and specialty contractors, focusing on job costing, WIP reporting, payroll and field integrations.",
    seoTitle: "Best Construction Accounting Software of 2026",
    seoDescription: "Sage Intacct Construction, Sage 300 CRE, Foundation, Trimble Spectrum, QuickBooks Enterprise and Acumatica compared for US and Canadian contractors.",
    topPicks: [
      { label: "Best cloud construction accounting", product: "sage-intacct-construction" },
      { label: "Best for certified and union payroll", product: "foundation-software" },
      { label: "Best for deep legacy functionality", product: "sage-300-cre" },
      { label: "Best all-in-one for smaller contractors", product: "sage-100-contractor" },
      { label: "Best construction ERP with unlimited users", product: "acumatica" },
      { label: "Best cloud ERP for union and service contractors", product: "viewpoint-spectrum" },
      { label: "Best for contractors on QuickBooks", product: "quickbooks-enterprise" },
    ],
    awards: [
      { label: "Best Cloud Construction Accounting", product: "sage-intacct-construction", why: "Real-time job cost and WIP, multi-entity support and a Procore integration in a cloud-native system.", whoFor: "Mid-sized contractors moving off QuickBooks or on-premises systems." },
      { label: "Best for Contractor Payroll", product: "foundation-software", why: "Certified and union payroll with construction-savvy support.", whoFor: "US contractors doing prevailing-wage work." },
      { label: "Best for Union and Service Contractors", product: "viewpoint-spectrum", why: "Cloud construction ERP with multi-union payroll, service management and field materials tracking, connected to Trimble's estimating and project tools.", whoFor: "Mid-sized US general, specialty and service contractors." },
    ],
    pricingExplainer: "Most construction accounting systems are quoted by modules and users, with implementation by construction-specialist partners. QuickBooks Enterprise is the exception, from $2,210 a year for one user.",
    buyersGuide: constructionGuide,
    faqs: [
      { q: "What's the best construction accounting software?", a: "Sage Intacct Construction is our top cloud pick; Foundation Software and Trimble Spectrum stand out for construction payroll, and QuickBooks Enterprise is the easiest upgrade for small contractors on QuickBooks." },
      { q: "How much does construction accounting software cost?", a: "QuickBooks Enterprise starts at $2,210 a year for one user. Most construction systems are quoted; third-party estimates put Spectrum at about $50–$200 per user per month and Sage Intacct Construction deployments at about $15,000–$60,000+ a year." },
    ],
    comparisons: ["sage-intacct-construction-vs-viewpoint-spectrum"],
    guides: ["job-costing-software", "construction-accounting-software-pricing", "construction-wip-report-guide"],
    image: images.siteTrailers,
    lastUpdated: UPDATED,
  },
  {
    slug: "nonprofit-accounting-software",
    name: "Nonprofit Accounting Software",
    shortName: "Nonprofit",
    group: "industry",
    icon: "HandHeart",
    description: "Fund accounting, grant tracking and nonprofit reporting.",
    intro: "We compared accounting systems for US nonprofits and Canadian charities, from small-business ledgers with classes to dedicated fund accounting.",
    seoTitle: "Best Nonprofit Accounting Software of 2026",
    seoDescription: "Sage Intacct, Blackbaud Financial Edge NXT, MIP Accounting, Aplos, QuickBooks Online and Xero compared for fund accounting and grant reporting.",
    topPicks: [
      { label: "Best fund accounting overall", product: "sage-intacct" },
      { label: "Best for Raiser's Edge users", product: "blackbaud-financial-edge-nxt" },
      { label: "Best for small nonprofits and churches", product: "aplos" },
      { label: "Best for grant-funded and public-sector organizations", product: "mip-fund-accounting" },
      { label: "Best for nonprofits already on QuickBooks", product: "quickbooks-online" },
      { label: "Best unlimited-user option", product: "xero" },
    ],
    awards: [
      { label: "Best Fund Accounting", product: "sage-intacct", why: "Dimensions map cleanly to funds, grants and programs, with multi-entity support for related organizations.", whoFor: "Mid-sized nonprofits with grant reporting demands." },
      { label: "Best for Small Nonprofits", product: "aplos", why: "True fund accounting, donation tracking and a board portal on every plan, with published pricing from $79 a month and free phone support.", whoFor: "Small US nonprofits and churches tracking restricted funds." },
    ],
    pricingExplainer: "Small nonprofits can use small-business ledgers or purpose-built tools like Aplos (from $79/month with fund accounting). Mid-market fund accounting systems (Sage Intacct, MIP, Financial Edge NXT) are quoted annually.",
    buyersGuide: nonprofitGuide,
    faqs: [
      { q: "Can nonprofits use QuickBooks Online?", a: "Yes, smaller nonprofits often use classes to track funds. Organizations that need statements by fund usually move to Aplos, and larger organizations with many grants move to Sage Intacct or MIP." },
      { q: "What's the best accounting software for small nonprofits?", a: "Aplos is our pick for small US nonprofits and churches: true fund accounting from $79 a month with donation tracking and phone support." },
    ],
    comparisons: ["quickbooks-online-vs-sage-intacct", "aplos-vs-quickbooks-online", "mip-fund-accounting-vs-sage-intacct"],
    guides: ["sage-intacct-for-nonprofits", "nonprofit-accounting-software-guide", "outgrowing-quickbooks"],
    image: images.documentsTable,
    lastUpdated: UPDATED,
  },
];

/** Categories we're researching. Shown as "in research" only; nothing is ranked until every product is scored. */
export const plannedCategories = [
  "AP automation",
  "Expense management",
  "Sales tax software",
  "Inventory management",
  "Field service management",
  "Project management",
  "CRM",
  "POS systems",
  "Accounting practice management",
  "Time and scheduling",
];
