/* In-depth, research-based review bodies for non-Sage products (markdown). */

const qbo = `
## The short answer

QuickBooks Online is still the default small-business ledger in the US, mostly because of its ecosystem: almost every bookkeeper knows it and almost every business app connects to it. It's no longer cheap, and it's built for single-entity businesses.

## Pricing (US, standard monthly rates, checked November 2026)

| Plan | Price | Users | Adds |
|---|---|---|---|
| Simple Start | $38/month | 1 | Invoicing, bank feeds, sales tax, basic reports |
| Essentials | $85/month | 3 | Bill management, time tracking, multi-currency |
| Plus | $140/month | 5 | Inventory, project profitability, budgets, classes |
| Advanced | $340/month | 25 | Custom roles, batch transactions, advanced reporting |

Essentials, Plus and Advanced prices rose for renewals on or after **August 1, 2026**. Intuit often discounts the first months, so compare standard rates. In **Canada**, QuickBooks Online is a separate edition with CAD pricing (EasyStart $30, Plus $110, Advanced $220 CAD per month on Intuit's Canadian page), GST/HST/QST support and a French interface.

## Where it wins

- **Ecosystem:** the largest app marketplace in small-business accounting, plus the biggest pool of ProAdvisors.
- **Bank feeds and rules:** fast categorization that learns from your edits.
- **Payroll and payments:** QuickBooks Payroll and Payments are native, which keeps everything in one login.
- **Canada:** a genuinely localized edition rather than a US product with Canadian tax rates bolted on.

## Where it falls short

- **Price creep:** two increases in two years; Plus at $140/month now costs far more than Xero Growing or Zoho Books Professional.
- **User caps:** 1, 3, 5 or 25 users by plan.
- **Multi-entity:** each company is a separate subscription, and consolidation happens in spreadsheets.
- **Inventory:** fine for simple product businesses, not for multi-warehouse distribution.

## The cost of a typical small business

A 6-person service company that needs 4 users and project profitability lands on **Plus at $140/month ($1,680/year)**, plus QuickBooks Payroll and card processing. The same team on Xero Growing pays $59/month with unlimited users, which is why QuickBooks' value score dropped this year.

## When to leave

Common triggers: a second legal entity, intercompany transactions, more than 25 users, approval workflows, or a close that takes more than two weeks. Most growing companies move to Sage Intacct, NetSuite or Business Central.

## Verdict

Choose QuickBooks Online when ecosystem and accountant familiarity matter more than price. Revisit the decision when you add entities.
`;

const xero = `
## The short answer

Xero is the best QuickBooks alternative for small teams that want everyone in the books. **Unlimited users on every plan** and a fast reconciliation workflow are real advantages; online-only support and add-on payroll are the trade-offs.

## Pricing (checked November 2026)

**United States (after the October 1, 2026 increase):** Early $27/month (limited invoices and bills), Growing $59/month, Established $97/month (multi-currency, projects, expenses, analytics). Prices exclude sales tax.

**Canada (CAD, after the April 1, 2026 increase):** Starter $25/month, Standard $60/month, Premium $80/month, excluding tax. Canadian subscribers billed in USD keep USD pricing.

## Where it wins

- **Unlimited users:** owners, staff and advisors all log in without per-seat fees.
- **Reconciliation:** suggested matches and bulk reconcile make month-end quick.
- **Multi-currency (Established/Premium):** automatic rates and realized/unrealized gains, useful for USD/CAD businesses.
- **App marketplace:** strong integrations for e-commerce, payments and document capture.

## Where it falls short

- **Payroll:** no native US or Canadian payroll. US businesses typically add Gusto; Canadian businesses add an app such as Wagepoint.
- **Support:** online and case-based only; no phone line.
- **Early plan limits:** caps on invoices and bills each month.
- **Inventory:** basic.

## Xero vs QuickBooks Online

On comparable US tiers Xero is cheaper ($59 vs $85) and includes unlimited users. QuickBooks wins on accountant familiarity, phone support and native payroll.

## Verdict

A strong, fairly priced ledger for teams of 3–20 where several people need access. Price payroll separately.
`;

const freshbooks = `
## The short answer

FreshBooks is the most pleasant way for a service business to invoice, track time and get paid. Its pricing by billable clients and per team member makes it a poor fit for product businesses or larger teams.

## Pricing (checked November 2026)

US monthly prices after the **March 5, 2026** increase: **Lite $23** (up to 5 billable clients), **Plus $43** (up to 50 clients), **Premium $70** (unlimited clients), **Select** by quote. Each additional team member costs **$11/month**. In Canada, FreshBooks lists **Lite at $26 CAD/month**; confirm Plus and Premium CAD prices on FreshBooks' site.

## Where it wins

- **Invoices, proposals and retainers** that clients pay quickly
- **Built-in time tracking** that flows to invoices
- **Approachability** for owners without an accounting background
- **Canadian company** (Toronto) with CAD billing and GST/HST on invoices

## Where it falls short

- Billable-client caps on Lite and Plus
- $11/month per extra team member
- No inventory management
- Thinner reporting than QuickBooks or Xero

## Who it fits

Consultants, agencies, designers and trades that bill clients for time and expenses, typically with fewer than 10 people.

## Verdict

Pick FreshBooks for invoicing-first service work. Move to QuickBooks, Xero or Zoho Books when you need inventory, deeper reports or a bigger team.
`;

const zoho = `
## The short answer

Zoho Books gives you the most features per dollar in small-business accounting: workflow automation, multi-currency, projects and inventory at a fraction of QuickBooks' price, plus a usable free plan.

## Pricing (US, per organization, checked November 2026)

| Plan | Monthly | Billed annually | Users |
|---|---|---|---|
| Free | $0 | $0 | 1 + accountant |
| Standard | $20 | $15 | 3 |
| Professional | $50 | $40 | 5 |
| Premium | $70 | $60 | 10 |
| Elite | $150 | $120 | 10 |
| Ultimate | $275 | $240 | See Zoho |

The Free plan supports up to 1,000 invoices a year. Paid plans include a 14-day trial.

## Where it wins

- **Automation:** workflow rules, approvals and custom functions without third-party tools.
- **Portals:** customer and vendor portals for invoices, quotes and purchase orders.
- **Zoho suite:** works naturally with Zoho CRM, Inventory and other Zoho apps.
- **Value:** Professional at $50/month covers features QuickBooks charges $140 for.

## Where it falls short

- Fewer US bookkeepers and CPAs know it.
- The interface is dense in places.
- A smaller third-party app ecosystem than QuickBooks or Xero.

## Canada

Zoho offers a Canadian edition with GST/HST and provincial tax support.

## Verdict

The best value full-featured ledger for budget-conscious small businesses, especially Zoho CRM users.
`;

const wave = `
## The short answer

Wave is the best free option for freelancers and microbusinesses in both the US and Canada. You'll outgrow it once you hire staff or need real reporting.

## Pricing (checked November 2026)

- **Starter:** free (unlimited invoices, estimates and bookkeeping records)
- **Pro:** **$19 USD/month** (or $190/year) in the US, **$25 CAD/month** in Canada, adding automatic bank imports, receipt capture and reduced card fees on early transactions

Card payments cost extra (2.9% + $0.60 per transaction on Starter).

## Where it wins

Genuinely free invoicing and double-entry bookkeeping, a simple interface, and availability in both countries. Wave is owned by H&R Block and headquartered in Toronto.

## Where it falls short

Few integrations, basic reporting, mostly self-serve support, and no inventory or project costing.

## Verdict

Start on Wave when cash is tight and books are simple. Plan your move to Zoho Books, Xero, QuickBooks Online or (in Canada) Sage Accounting as you grow.
`;

const netsuite = `
## The short answer

NetSuite is the best-known cloud ERP for product companies that want finance, inventory, order management, CRM and e-commerce in one suite. That breadth costs more and takes longer to implement than finance-led systems.

## Pricing

Oracle doesn't publish NetSuite prices. Third-party estimates for 2026:

- **Base platform:** about **$999/month**, more for higher editions
- **Full users:** about **$129–$199 per user per month**
- **Employee self-service users:** about **$15–$25 per user per month**
- **Typical totals:** about **$3,000–$5,000/month** for a 10-user core ERP and **$10,000–$25,000/month** for 50 users with ERP, CRM and e-commerce

Implementation is extra, and multi-year terms can lower the annual rate. Negotiate renewal caps; renewal increases are a common complaint.

## Where it wins

- One database for finance, inventory, orders, procurement and CRM
- **OneWorld** for multi-subsidiary, multi-currency, multi-country operations
- A huge partner and developer ecosystem with SuiteCloud customization

## Where it falls short

- Higher total cost of ownership than finance-only systems
- Longer implementations (commonly 3–9 months)
- Customization can complicate upgrades

## NetSuite vs Sage Intacct

Choose NetSuite when operations (inventory, fulfillment, multi-channel orders) matter as much as finance. Choose Sage Intacct when finance, consolidation and reporting are the bottleneck.

## Verdict

The default all-in-one cloud ERP for growing product companies, priced accordingly.
`;

const bc = `
## The short answer

Microsoft Dynamics 365 Business Central offers the best balance of ERP depth and price transparency in the mid-market, especially for companies already standardized on Microsoft 365.

## Pricing (US, paid yearly, checked November 2026)

- **Essentials:** $80 per user per month (financials, sales, purchasing, inventory, projects)
- **Premium:** $110 per user per month (adds manufacturing and service management)
- **Team Members:** $8 per user per month (read, approvals and light entry)

Canadian pricing is in CAD and differs; check Microsoft's Canadian page or your partner. Implementation is billed by your Microsoft partner.

## Where it wins

- **Published pricing**, rare in the mid-market
- **Microsoft integration:** Outlook, Excel, Teams, Power BI and Power Automate
- **Manufacturing on Premium**
- A large North American partner network

## Where it falls short

- Partner quality varies widely
- Per-user pricing adds up for large teams
- Multi-entity consolidation is less elegant than Sage Intacct's
- Industry needs often require AppSource add-ons

## Verdict

A strong, budgetable ERP for Microsoft-centric distributors and light manufacturers. Choose the partner as carefully as the software.
`;

const acumatica = `
## The short answer

Acumatica is the most flexible ERP licensing model on our list: it's priced by resources and modules rather than named users, with strong editions for distribution, manufacturing and construction.

## Pricing

Acumatica doesn't publish a price list. Partner and third-party estimates:

- **Entry (General Business Edition):** about **$6,396/year**, covering up to 10 user licenses and 1,000 monthly transactions (per partner Cargas)
- **Small business with 1–2 modules:** about **$12,000–$25,000/year**
- **Implementation:** commonly **$40,000–$150,000** for mid-market projects

## Where it wins

- **Unlimited users** on resource-based licensing
- **Industry editions:** Construction, Distribution, Manufacturing, Retail-Commerce, Field Service, Professional Services
- A modern browser interface, with Acumatica-hosted or private cloud options

## Where it falls short

- Pricing still requires a partner quote
- A smaller ecosystem than NetSuite
- Partner-dependent implementations

## Verdict

A strong NetSuite and Sage Intacct alternative for distributors, manufacturers and contractors, especially when many people need occasional access.
`;

const gusto = `
## The short answer

Gusto is the easiest full-service payroll for US small businesses, with benefits, onboarding and HR built in. It doesn't pay Canadian employees.

## Pricing (US, checked November 2026)

| Plan | Base | Per person | Highlights |
|---|---|---|---|
| Simple | $49/month | $6 | Single-state payroll, W-2s and 1099s |
| Plus | $80/month | $12 | Multi-state, time and PTO, next-day direct deposit |
| Premium | $180/month | $22 | Dedicated support, HR compliance, advanced reporting |

**Example:** a 10-person, single-state team on Simple pays $49 + (10 × $6) = **$109/month**. On Plus, it's $80 + (10 × $12) = **$200/month**. Gusto charges only for active employees.

## Where it wins

Automatic federal, state and local tax filings, clean employee self-service, benefits administration and 401(k) integrations, and strong accounting integrations (QuickBooks Online, Xero).

## Where it falls short

US only; per-person fees add up; support quality varies by plan.

## Verdict

The default for US small businesses running payroll themselves. Compare OnPay if you're multi-state and price-sensitive.
`;

const onpay = `
## The short answer

OnPay delivers full-service US payroll with multi-state support at one simple price: **$49/month plus $6 per worker** (checked November 2026).

## What's included

Unlimited pay runs (the per-worker fee applies once a month however often you run payroll), multi-state payroll, tax filings and W-2/1099 forms, and contractor payments. Specialized payroll for restaurants and agriculture is supported. HR and time-tracking add-ons cost extra.

## Cost example

A 10-person, multi-state team pays $49 + (10 × $6) = **$109/month**, about $91 less than Gusto Plus for the same team.

## Trade-offs

Fewer integrations than Gusto, extra cost for HR and time tools, and US only.

## Verdict

The best value for US employers who want reliable, multi-state payroll without paying for a platform.
`;

const rippling = `
## The short answer

Rippling is the most capable workforce platform for growing companies, and one of few that runs **US and Canadian payroll from one system**. Expect to pay well above its advertised starting price.

## Pricing

The platform starts at about **$8 per user per month**; payroll, benefits, time, IT and spend modules are quoted separately. Third-party data suggests many companies pay about **$20–$35 per employee per month** once they add the modules they need. Prepaying annually can unlock discounts.

## Where it wins

- **One employee record** drives HR, payroll, devices, apps and spend, so a change flows everywhere automatically.
- **Cross-border payroll** for US and Canadian employees.
- A huge integration catalog and strong workflow automation.

## Where it falls short

Opaque, module-based pricing; more platform than very small businesses need; mixed support experiences.

## Verdict

The best choice for companies hiring on both sides of the border or consolidating HR, IT and payroll tools. Get a full module quote before comparing it with Gusto.
`;

const adp = `
## The short answer

RUN Powered by ADP offers dependable payroll and deep compliance support from the largest US payroll provider, at a less transparent price than Gusto or OnPay.

## Packages

Four packages: **Essential** (core payroll and tax), **Enhanced** (adds HR tools and background checks), **Complete** (adds live HR support and compliance tools) and **HR Pro** (advanced HR help, training and legal support).

## Pricing

ADP doesn't publish RUN prices. Third-party publications reported in 2026 that **Essential may start around $79/month plus $4 per employee** (not confirmed by ADP). For a 10-person team, total costs are commonly estimated at **$150–$250/month** once add-ons, year-end forms and per-run fees are included. Weekly payroll can cost more because some fees are charged per run.

## Where it wins

Compliance expertise, a clear growth path to ADP Workforce Now, and a wide range of add-ons.

## Where it falls short

No public pricing, add-ons increase costs, and US only (ADP Canada sells different products).

## Verdict

Choose ADP for an established provider and room to grow. Get quotes from Gusto and OnPay to compare.
`;

const paychex = `
## The short answer

Paychex Flex is a solid choice for US businesses that want a dedicated payroll specialist, but pricing is opaque and the interface is less modern than newer tools.

## Plans and pricing

Paychex sells **Flex Select**, **Flex Pro** and **Flex Enterprise** and asks you to request pricing. Third-party trackers offer directional estimates only: Select around **$47/month plus $3 per employee** and Pro around **$95/month plus $3 per employee**. The discontinued Essentials tier ($39 + $5 per employee) still appears on older sites.

## Where it wins

Named payroll specialists on higher tiers, broad HR and benefits services, and scalability to several hundred employees.

## Where it falls short

Quote-only pricing, an older interface and US only.

## Verdict

Good for owners who want a person to call. Compare written quotes carefully, because add-ons drive the price.
`;

const wagepoint = `
## The short answer

Wagepoint is the easiest affordable payroll for Canadian small businesses, with CRA remittances, T4s and Records of Employment handled for you.

## Pricing (CAD, checked November 2026)

- **One pay run per month:** $20/month plus $4 per employee or contractor
- **Core (unlimited pay runs):** $40/month plus $6 per employee or contractor

**Example:** a 10-person team on Core pays $40 + (10 × $6) = **$100 CAD/month**.

## Where it wins

Built around Canadian rules: source deductions, CRA remittances, T4s and ROEs, plus direct deposit, friendly support and integrations with QuickBooks Online and Xero. Headquartered in Ottawa.

## Where it falls short

Limited HR features, not suited to complex union or large multi-province employers, and Canada only.

## Wagepoint vs Sage Payroll

Wagepoint is slightly cheaper and more focused for payroll alone. Sage Payroll makes sense when you also want onboarding, timesheets or scheduling.

## Verdict

Start your Canadian small-business payroll shortlist with Wagepoint.
`;

const bamboo = `
## The short answer

BambooHR is the HRIS employees and managers actually enjoy using. Pricing is now published per employee, and payroll is a US-only add-on.

## Pricing (checked November 2026)

For companies with **more than 25 employees**, BambooHR lists:

| Plan | Per employee per month | Highlights |
|---|---|---|
| Core | $10 | Records, onboarding, time off, reporting |
| Pro | $17 | Adds performance, engagement and more |
| Elite | $25 | Adds advanced HR tools and support |

Companies with **25 or fewer employees** pay a **flat monthly rate starting at $250**. Payroll, benefits administration and time tracking are priced separately.

## Where it wins

Excellent usability, strong onboarding and time-off workflows, and a large integration marketplace.

## Where it falls short

Payroll is US-only, and the flat minimum makes it pricey for very small teams.

## Canada

The HRIS works for Canadian employees; pair it with a Canadian payroll provider such as Wagepoint or Sage Payroll.

## Verdict

Pick BambooHR when manager adoption matters most.
`;

const hibob = `
## The short answer

HiBob (Bob) is a modern HR platform for mid-sized companies with distributed or multi-country teams, with strong performance and compensation tools.

## Pricing

HiBob doesn't publish prices. Third-party estimates suggest about **$8–$25 per employee per month** depending on modules and headcount (core around $5–$10; fuller suites with performance and compensation around $16–$25). Multi-year contracts lower the rate, and implementation can add roughly 10–20% of the annual cost.

## Where it wins

An engaging interface, multi-country support (including the US and Canada), compensation planning and performance management.

## Where it falls short

Quote-based pricing, payroll through partners, and more platform than small companies need.

## Verdict

A strong choice for 100+ employee companies across locations.
`;

const foundation = `
## The short answer

Foundation Software is a contractor-focused accounting and payroll system for US firms whose biggest pain is construction payroll.

## Strengths

Certified payroll for prevailing-wage work, union payroll, job costing and equipment costing, with support staff who understand construction accounting. Cloud and on-premises options are available.

## Pricing

Quote-based.

## Trade-offs

US only, less multi-entity depth than Sage Intacct Construction, and no public pricing.

## Verdict

If certified and union payroll drive your evaluation, include Foundation alongside Sage Intacct Construction and Sage 300 CRE.
`;

const blackbaud = `
## The short answer

Financial Edge NXT is Blackbaud's fund accounting system, and it makes the most sense for nonprofits already running fundraising in Raiser's Edge NXT.

## Strengths

Fund and grant accounting, nonprofit reporting, and tight integration with Raiser's Edge NXT so gifts flow into the ledger.

## Security note

In 2024 the FTC finalized an order requiring Blackbaud to strengthen its data security after a 2020 ransomware incident. Ask about current controls and SOC reports during evaluation.

## Pricing

Quote-based.

## Financial Edge NXT vs Sage Intacct

Financial Edge NXT wins on Raiser's Edge integration. Sage Intacct is generally stronger on multi-entity reporting, dimensions and usability.

## Verdict

The right choice for committed Blackbaud shops; others should shortlist Sage Intacct first.
`;

export const otherReviewBodies: Record<string, string> = {
  "quickbooks-online": qbo,
  xero,
  freshbooks,
  "zoho-books": zoho,
  wave,
  netsuite,
  "dynamics-365-business-central": bc,
  acumatica,
  gusto,
  onpay,
  rippling,
  "adp-run": adp,
  "paychex-flex": paychex,
  wagepoint,
  bamboohr: bamboo,
  hibob,
  "foundation-software": foundation,
  "blackbaud-financial-edge-nxt": blackbaud,
};
