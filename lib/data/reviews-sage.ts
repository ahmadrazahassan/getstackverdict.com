/* In-depth, research-based review bodies for the Sage lineup (markdown). */

const intacct = `
## The short answer

Sage Intacct is the best cloud financial management system for mid-sized organizations whose real problem is the close: multiple entities, intercompany activity, reporting that lives in spreadsheets, and auditors asking for controls. It isn't the cheapest option and it isn't an all-in-one ERP. But for finance-led organizations between roughly $4 million and several hundred million dollars in revenue, it does the core job (getting accurate, consolidated numbers out fast) better than anything else we've reviewed.

## What Sage Intacct is (and isn't)

Intacct started in 1999 as one of the first cloud accounting platforms built for mid-sized companies, and Sage acquired it in 2017. Today it's Sage's flagship product in North America and, as Sage notes, the only finance solution preferred by the AICPA.

Sage describes Intacct as "cloud ERP financial management." In practice that means:

- **Core financials:** Sage defines these as six functions: general ledger, accounts payable, accounts receivable, cash management, order management and purchasing, with dimensions, dashboards and reporting on top.
- **Extended modules (priced separately):** multi-entity and global consolidations, revenue recognition and contract/subscription billing, project accounting, fixed assets, lease accounting, allocations, close automation, spend management, sales and use tax, inventory, planning, Sage Expense Management and Sage HCM payroll and HR.
- **Operations add-on:** **Distribution and Manufacturing Operations for Sage Intacct** adds sales orders, procurement, multi-warehouse inventory, work orders, routings, backflushing and a single MRP run across every level of a bill of materials.
- **What it isn't:** a process-manufacturing ERP with batch genealogy across many plants and countries. That's Sage X3's job.

Sage positions Intacct for organizations with **more than about $4 million in annual revenue or more than 20 employees.** Below that, Sage itself steers buyers toward Sage 50 or (in Canada) Sage Accounting. Sage says Intacct is used by more than **30,000** organizations.

## The feature that sells it: dimensions

Most small-business ledgers make you encode reporting into the chart of accounts. You end up with accounts like "6100-Marketing-Chicago" and "6100-Marketing-Toronto" and a chart of accounts with more than a thousand lines that nobody can maintain.

Intacct keeps a **short chart of accounts** and tags every transaction with **dimensions**: entity, location, department, project, customer, vendor, employee, item, class, plus custom dimensions you define (for example, fund, grant, property, or a new **work order** dimension added in 2026 R1).

The payoff is that one report can slice revenue by location, then department, then project, without anyone rebuilding the chart of accounts or exporting to Excel. For controllers this is the main reason to switch: reporting stops being a monthly spreadsheet project and becomes a saved report.

**A practical tip:** dimension design is the single biggest success factor in an Intacct project. Spend time with your partner deciding which dimensions are required on which transactions *before* you migrate data.

## Multi-entity and consolidation

If you run more than one legal entity, Intacct is built for you. Each entity can keep its own books, base currency and tax settings, and the system handles:

- **Intercompany transactions** with automatic due-to and due-from entries
- **Inter-entity invoices**, which users with entity-level access can now create directly (2026 R4)
- **Consolidation** at any level of your entity hierarchy, including partial ownership structures
- **Multi-currency** with revaluation, which matters for US companies with Canadian subsidiaries and vice versa
- **Shared or entity-specific** vendors, customers and chart of accounts

This is the most common trigger for leaving QuickBooks Online or Sage 50. Once intercompany entries and consolidation happen in Excel, closing takes weeks instead of days.

## AI in Sage Intacct (2026)

In 2026 Sage moved from a single assistant to a set of task-specific **AI agents**, alongside **Sage Copilot** for natural-language questions. Per Sage:

| Agent | What it does |
|---|---|
| **Close agent** | Tracks close tasks, flags issues and bottlenecks, and guides the team through month-end |
| **AP Automation agent** | Reads incoming bills, matches them to purchase orders, codes account and department, and flags duplicates |
| **Financial Assurance agent** | Scans every journal entry as it's posted to detect anomalies, duplicates and unusual transactions |
| **Time agent** | Pulls from meetings, email and documents to pre-fill timesheets |
| **Finance Intelligence agent** | Answers questions about any report or transaction, including variance analysis |

Two details matter for finance leaders. First, Sage says **AI actions are logged and traceable**, and **human approval is required before consequential actions**, which is what your auditors will want to hear. Second, the **Sage Intacct AI Gateway** (2026 R2) exposes Intacct data to approved AI applications through the REST API and an MCP server, so you aren't locked into Sage's own assistant.

Our view: the agents target the right problems (AP keying, close tracking, anomaly detection). The Financial Assurance agent is the most interesting for controllers, because it reviews 100% of entries rather than a sample. Sage's own headline claims (close "up to 90% faster", the AP Automation agent processing "2x invoices, half the time") come from individual customer results, so measure against your own error and cycle-time baseline during the first few closes.

## Platform, integrations and security

- **Integrations:** Sage lists **350+ vetted integrations** in the Sage Intacct Marketplace, a native **Salesforce** integration, open web services (API), and **Sage Intacct Data Flows** so business users can configure integrations without code.
- **AI Gateway and Data Cloud:** the AI Gateway gives approved AI tools secure access to Intacct data through the REST API and an MCP server; Data Cloud syncs Intacct data with HR, CRM and operational data for analytics.
- **Sandbox:** a sandbox copy of your production company is available as an additional module, which matters if you build integrations.
- **Security:** audit trails, role-based permissions, approval workflows and passkey sign-in (2026 R4). Sage's public Trust Center lists ISO/IEC 27001 certification; ask Sage for its full assurance reports (such as SOC reports) during evaluation.

## What changed in 2026

Sage Intacct ships quarterly releases. Notable 2026 changes from the official release notes:

- **R1:** Work Order Management with a work order dimension; line-level approvals on purchase requisitions and orders; a fixed asset roll-forward report; GL account reconciliation tools for matching offsetting entries.
- **R2:** the AI Gateway (REST API and MCP server); Bridge as an electronic payment provider; release of retainage across all invoice lines for construction; automatic grouping of depreciation postings.
- **R3 (August 2026):** Smart Excel reporting (early adopter); draft invoices for billing groups to support Revenue Management; AI anomaly detection in AP Automation; a hospitality daily sales report with Craftable.
- **R4:** the Finance Intelligence agent reached general availability; Connected Reporting for Excel (early adopter) for refreshable Excel reports on live Intacct data; Sovos sales tax for Order Entry (US); exemption certificate management with Avalara; GST and VAT transaction allocations in AP (early adopter); WIP schedules that include commitments; a subcontractor payment application workflow; delegate and crew timesheets; passkey sign-in.

The pattern is clear: Sage is investing heavily in AP automation, Excel-native reporting, construction, and AI with controls.

## Industry editions

Intacct's industry depth is a real differentiator. Sage highlights construction, healthcare, hospitality, financial services, nonprofit, professional services and SaaS, and markets separate editions for several of them:

- **Nonprofit:** fund and grant accounting through dimensions, grant tracking and billing, nonprofit revenue recognition for ASU 2018-08 and ASC 606, a digital board book, and Sage Intacct Fundraising powered by DonorPerfect. Sage cites G2 rankings putting Intacct first in customer satisfaction for nonprofit accounting.
- **Construction (Sage Intacct Construction):** job costing, commitments, AIA billing with retainage, WIP and Procore integration. See our separate review.
- **Real estate (Sage Intacct Real Estate):** lease administration, tenant management and portfolio reporting.
- **SaaS and software:** contract and subscription billing (Sage cites 500+ billing scenarios), ASC 606 revenue recognition and SaaS Intelligence metrics.
- **Healthcare and multi-location services:** location-level P&Ls and consolidated reporting across clinics or sites.
- **Professional services:** project accounting, time and expenses, and utilization.

## Who it fits: four realistic scenarios

These are illustrative profiles we use to test fit, not customer stories.

**A six-entity healthcare group in Texas.** Each clinic is its own entity, with shared services billed from a management company. Intacct handles the intercompany allocations and gives leadership a consolidated P&L with clinic-level drill-down. This is Intacct's home turf.

**A Vancouver SaaS company billing in USD and CAD.** Subscription contracts need ASC 606 revenue schedules, and the board wants deferred revenue and ARR reporting. Revenue management plus multi-currency covers both currencies without a separate Canadian file.

**A Chicago nonprofit with restricted grants.** Restricted and unrestricted funds map to dimensions, and grant reporting comes from the same ledger that produces the Form 990 schedules.

**A 40-person Ontario manufacturer.** It depends on the production. For assembly with work orders, routings and MRP, Distribution and Manufacturing Operations for Sage Intacct now keeps production and finance on one platform. A food or chemical processor that needs batch genealogy, quality control and multi-site planning should look at Sage X3 instead.

## Pricing: what Sage Intacct really costs

Sage doesn't publish prices. Its pricing page says plans are "based on the modules that are included," grouped into Accounting and ERP, Planning, Analytics and Human Capital Management. Intacct is an **annual subscription** with **implementation billed separately**. Here's what third-party buyer data and analysts report (see sources below):

| Cost item | Typical range reported |
|---|---|
| Entry deployment (1 user, core financials) | About $9,000–$13,200 per year |
| Small and mid-sized deployments | About $15,000–$60,000 per year |
| Each add-on module | Commonly +$3,000–$10,000 per year |
| Implementation (one-time) | Often 1–1.75× the first-year subscription |
| Year-one total for mid-market projects | About $50,000–$150,000 |
| Renewal increases | About 3%–8% per year |

**What drives the price up:** the number of entities, full (rather than view-only or approver) users, add-on modules such as revenue management, project accounting and multi-entity consolidation, integrations, and how much history you migrate.

**How to negotiate:**

1. Ask for a **multi-year renewal cap in writing**; renewal increases are the most common surprise.
2. Separate **full users from business (approver/view) users** in the quote.
3. Phase modules: start with what you'll use in year one.
4. Get the **implementation statement of work** with fixed deliverables, not just hours.
5. Ask whether pricing for Canadian entities is in **USD or CAD**.

## Implementation: what to expect

Sage says implementations **typically take 3–6 months**, depending on scope. Sage recommends using its own team or a certified partner rather than self-implementing.

A typical project:

1. **Design (weeks 1–4):** chart of accounts redesign, dimension design, entity structure, approval workflows.
2. **Build and migrate (weeks 4–10):** configuration, opening balances, open AR/AP, and 12–24 months of summarized history. Detailed transactions usually stay in the old system for reference.
3. **Integrate (in parallel):** CRM (Salesforce has a native integration), payroll, expense management, sales tax, banking.
4. **Test and parallel-run (weeks 10–16+):** at least one parallel close before cutover.
5. **Train:** every customer gets Sage Intacct Learning through Sage University, including complimentary onboarding courses, role-based learning paths and certifications. A paid Learning Membership unlocks advanced courses, and some courses carry CPE credit.

**Choosing a partner matters more than almost any other decision.** Ask for references in your industry and at a similar entity count, and ask who on their team will actually do the work.

## Where Sage Intacct falls short

- **Price transparency:** no public pricing makes early budgeting hard, and add-ons stack up.
- **Implementation effort:** 3–6 months and careful dimension design are needed to get the full value.
- **Operational depth costs extra:** inventory, work orders and MRP need the separate Distribution and Manufacturing Operations add-on, and process manufacturers with batch genealogy needs are better served by Sage X3.
- **Partner variability:** project quality depends on who implements it.
- **Small-business fit:** single-entity businesses under about $4M in revenue rarely need it.

## Sage Intacct vs the alternatives

| If you're comparing… | Choose Sage Intacct when… | Choose the other when… |
|---|---|---|
| **NetSuite** | Finance, consolidation and reporting are the bottleneck | You need inventory, order management and e-commerce in one suite |
| **Business Central** | You want deeper multi-entity and dimensional reporting | You're Microsoft-centric and want published per-user pricing |
| **Acumatica** | You're finance-led and multi-entity | You need unlimited users and manufacturing or distribution depth |
| **QuickBooks Online / Sage 50** | You've outgrown single-entity accounting | You have one entity and a simple close |

See our head-to-head comparisons for detail.

## US and Canadian considerations

**United States:** Intacct supports US GAAP, ASC 606 revenue recognition and 1099 reporting. Sales tax runs through integrations such as Avalara, and Sovos was added for Order Entry in 2026. Payroll is handled by integrated providers (ADP, Paylocity, Rippling and others).

**Canada:** Sage Canada sells Intacct with the same guideline ($4M+ revenue or 20+ employees) and publishes Canada-specific release notes. Intacct transacts in more than 200 currencies, so a Canadian entity can use CAD as its base currency, and consolidation is ASC 830 (FAS 52) compliant with cumulative translation adjustments. Indirect tax runs through Intacct's multi-tax capability, and 2026 R4 added GST allocations in AP as an early-adopter feature. Confirm your GST/HST, PST and QST setup, and any French-language requirements, in the demo.

**Proof points Sage cites:** customers report payback in as little as six months, and Intacct ranked first in customer satisfaction in G2's Summer 2026 mid-market accounting and nonprofit accounting grid reports.

## Our verdict

If your finance team spends the first two weeks of every month consolidating entities and building reports in Excel, Sage Intacct is the system most likely to give you that time back. Its dimensions, multi-entity engine, industry editions and 2026 AI agents add up to the strongest finance-first platform in the mid-market. Go in with a realistic budget, a strong partner and a well-designed set of dimensions, and negotiate renewals up front.
`;

const intacctConstruction = `
## The short answer

Sage Intacct Construction is the strongest cloud construction accounting system we've reviewed for mid-sized contractors. It combines Sage Intacct's multi-entity financial engine with the workflows general ledgers don't understand: committed costs, change orders, AIA billing, retainage and work-in-progress (WIP) schedules. Sage calls it "the only cloud-native accounting solution preferred by the AICPA."

## Why contractors outgrow general accounting

General ledgers treat a job as a class or a customer. Contractors need to know, while a job is still running, what's committed to subcontractors, what change orders are pending, how much retainage is held, and whether the job is over- or under-billed. Getting that from QuickBooks means spreadsheets, and spreadsheets are what bonding companies and lenders don't trust.

## What it does (per Sage)

- **Job costing:** actual and committed costs tracked in real time across multiple projects and entities, with cost codes, cost types and change-order tracking.
- **Billing for every contract type:** fixed price, time and materials, and cost-plus contracts, with **AIA billing** and retainage. Since 2026 R2 you can release retainage across all invoice lines at once.
- **WIP that writes its own entries:** Sage says Intacct automatically creates and manages **over- and under-billing GL transactions**, lets you run WIP by sub-job, keeps historical WIP by job and (since 2026 R4) includes commitment amounts.
- **Subcontractor payments:** a subcontractor payment application workflow reached general availability in 2026 R4.
- **Crew timesheets:** create timesheets for whole crews with Sage Intelligent Time and delegate approvals when an approver is away (2026 R4).
- **Controls and alerts:** Smart Events and Smart Rules trigger alerts and enforce controls; dashboards and scheduled report distribution keep owners and PMs on the same numbers.
- **Multi-entity:** contractors that run separate companies for operations, equipment and real estate can consolidate them "in minutes, not days."

Sage's own outcome claims (from customer results): up to **40%** gain in work efficiency from automated AP and AR, up to **50%** shorter month-end close, and up to **75%** more time spent on analysis.

## Field and estimating integration

Sage Intacct Construction has an open API, and Sage names **Procore**, **Autodesk** and **Timberscan** among its partner integrations. If your project managers live in Procore, this is one of the main reasons to choose Intacct over older on-premises systems.

## Payroll: decide early

Payroll isn't built into the ledger. Sage's own answer is:

- **Sage HCM**, a unified HR and payroll product Sage describes as built for construction, covering payroll, time tracking, onboarding, benefits and compliance, and connecting labor costs to projects (Sage's examples include union and certified rate tables);
- **ADP Workforce Now for Construction**, if you want fully outsourced payroll;
- Marketplace options such as **Arcoro** and **Lumber**.

## Pricing

A quoted annual subscription: Sage Intacct core plus construction modules, with partner implementation. Sage also offers **Sage Construction Essentials**, which it describes as the full power of Sage Intacct Construction "at a more accessible price point" for smaller contractors. Sage doesn't publish either price. As a floor, use Intacct's third-party ranges (about $9,000–$13,200 a year at entry and $15,000–$60,000+ for typical deployments), and expect construction modules and integrations to add to them.

## Who it fits

- General and specialty contractors that have outgrown QuickBooks or on-premises systems
- Contractors running several entities (operations, equipment, real estate)
- Contractor-developers who also want Sage Intacct Real Estate on the same platform

## Who should skip it

- Very small contractors: Sage points them to **Sage 100 Contractor**.
- Contractors who want everything, including payroll, in one on-premises package: compare **Sage 300 CRE**.

## Verdict

For contractors moving to the cloud, Sage Intacct Construction is the default to beat. Choose a partner who knows both construction accounting and Intacct, and settle your payroll approach (Sage HCM, ADP or a marketplace app) before kickoff.
`;

const sage50 = `
## The short answer

Sage 50 (formerly Peachtree in the US) is a deep small-business accounting product with unusually strong inventory and job costing, now offered as **Sage 50 Cloud** with a desktop option. It's priced well above cloud-native rivals, so it makes sense when you'll use its depth, not as a basic bookkeeping tool.

## Two editions, one name

Sage 50 is sold as **separate US and Canadian editions**. The US product is the former Peachtree Accounting (renamed Sage 50 in 2013). Features, user limits, pricing and payroll differ by country, so always check the right edition.

## Sage 50 Cloud vs Desktop

Sage describes **Sage 50 Cloud** as a full online platform: access from PC, Mac, tablet or phone with no installs or VPNs, real-time multi-user collaboration, automatic updates and backups, hosted on **Microsoft Azure**. **Sage 50 Desktop** offers the same features as a local install.

## US pricing (USD, checked November 2026 on sage.com)

| Plan | Monthly billing | Annual billing | Users |
|---|---|---|---|
| Pro Accounting | $132.17/month | $1,448/year | 1 |
| Premium Accounting (1 user) | $182.50/month | $1,947/year | 1–5 |
| Premium Accounting (2 users) | $260.50/month | $2,832/year | |
| Premium Accounting (5 users) | $493.83/month | $5,358/year | |
| Quantum Accounting (1 user) | $271.17/month | $2,841/year | 1–40 |
| Quantum Accounting (2 users) | $369.92/month | $3,918/year | |
| Quantum Accounting (3 users) | $441.00/month | $4,685/year | more than 3: call Sage |

Paying annually saves about 9% on Pro, 11% on Premium and 13% on Quantum (one user) compared with 12 monthly payments; in Canada the saving is about 8% on every plan.

## Canada pricing (CAD, checked November 2026 on sage.com)

| Plan | Monthly billing | Annual billing | Users |
|---|---|---|---|
| Pro Accounting | $142.25/month | $1,576/year | 1 |
| Premium Accounting (2 users) | $199.58/month | $2,211/year | up to 4 |
| Premium Accounting (4 users) | $397.75/month | $4,406/year | |
| Quantum Accounting (5 users) | from $734.92/month | $8,141/year | up to 40 |

In Canada, Sage also sells **payroll bundles**: Pro Accounting with Payroll from **$218.33/month** and Premium Accounting with Payroll from **$278.75/month** (2 users) or $488.58/month (4 users).

## Contract terms that matter

- **Minimum one-year commitment**, auto-renewing, charged up to a week before renewal.
- Sage offers a **full refund within 30 days** of first purchase. After that you can end the plan with 30 days' notice for a pro-rated refund.
- If the plan lapses, you drop to **read-only access** until the account is brought current.
- **Payroll** (US: W-2s and tax forms; Canada: T4s) is a separate do-it-yourself subscription priced by employee count and sold by phone.

## Free trial

The US Sage 50 page offers a **free trial of Sage 50 Premium**, and Sage Canada offers a **30-day free trial with no payment details**. (One older FAQ on Sage's US pricing page still says no trial exists; the trial buttons on the same page say otherwise.)

## What each plan adds (US)

- **Pro:** invoice and bill tracking, purchase orders and approvals, expense management, automated bank reconciliation, reporting, inventory (stock, assemblies, FIFO/LIFO), job management, cash flow management and Sage Security Shield fraud protection.
- **Premium:** multiple companies, purchase and change orders, advanced budgeting, departmental reporting, job costing by phase and cost level, serialized inventory and audit trails.
- **Quantum:** role-based permissions, workflow and order-process automation, project management, and industry features for construction, manufacturing and distribution.

In Canada the plan lists differ: Premium adds time and billing, bill of materials, departmental accounting and multi-location inventory; Quantum adds serial-number tracking, time slips, role-based access and up to 1,000 price lists.

## Where it shines

- **Inventory and job costing** deeper than most cloud ledgers at this price tier.
- **Support:** unlimited phone and online chat support, automatic updates, complimentary training and a dedicated Customer Success representative are included.
- **Easy switch from QuickBooks:** Sage offers free data migration from most QuickBooks versions.
- **Integrations:** Microsoft 365 (Outlook contacts, Excel reports, receipt upload), Sage AP Automation, Avalara, AutoEntry, and Stripe or PayPal invoice payments.

## Where it falls short

- **Price:** one-user Pro costs several times more than entry plans from QuickBooks Online or Xero.
- **Commitment:** annual contracts and read-only access if you lapse.
- **Interface:** denser than modern cloud apps.
- **Ecosystem:** a smaller marketplace than QuickBooks Online or Xero.

## Sage 50 vs QuickBooks Online

Choose **Sage 50** if inventory, assemblies, job costing or phone support matter most. Choose **QuickBooks Online** if you want a lower price, a huge app ecosystem and the system most bookkeepers already know.

## When to move up to Sage Intacct

Sage's own comparison: Intacct is for "scaling and mid-sized businesses with complex accounting needs," and the usual triggers are multiple entities, deeper financial insight, integrations, stronger controls and automation. Sage positions Intacct for about $4M+ revenue or 20+ employees.

## Verdict

Sage 50 earns its price for product and project businesses that need depth and want a phone number to call. Pay annually if you're sure, and use the 30-day refund window to confirm fit. Service businesses that mostly invoice should spend less elsewhere.
`;

const sageAccounting = `
## The short answer

Sage Accounting (formerly Sage One, renamed in 2016) is one of the best-value cloud ledgers for Canadian small businesses, particularly bilingual or Québec-based teams. It handles invoicing, bank feeds and **GST/HST/PST/QST**, and the Standard plan includes unlimited users for $50 CAD a month.

## Pricing (CAD, checked November 2026 on sage.com)

| Plan | Price | Users | Best for |
|---|---|---|---|
| Start | $23/month + tax | 1 | Solopreneurs and freelancers |
| Standard | $50/month + tax | Unlimited | Small businesses |
| Plus | $72/month + tax | Unlimited | Growing businesses needing inventory and multi-currency |

Plans are monthly with **no long-term contract**; you can upgrade or cancel at any time. At the time of checking, Sage was offering **3 months free** to new customers on monthly plans (existing Sage customers aren't eligible).

## What each plan adds

- **Start:** unlimited invoices, integrated payments, tracking what you're owed, automatic bank reconciliation, GST/HST calculation for CRA, and an English or French interface.
- **Standard:** unlimited users, advanced reports, quotes and estimates, cash flow forecasting, purchase invoices and automated receipt capture.
- **Plus:** inventory, stock and pricing; multi-currency invoicing and banking; automatic exchange-rate updates and an exchange gain/loss report; re-order limits and out-of-stock warnings.

## Why it fits Canada

Sage Accounting is sold in Canada (not the US), priced in CAD, and Sage says it automates **GST/HST/PST/QST** returns for the CRA. Support is offered in **English and French**, which matters for Québec businesses.

## Support and switching

- **Support:** online chat in English and French, **9 a.m.–8 p.m. ET, Monday–Friday** (excluding holidays), plus help docs and the Community Hub. There's no phone support listed for this product in Canada.
- **Switching:** import your chart of accounts, contacts and bank data with CSV templates, or use **MoveMyBooks** to bring two years of transactional data across, which Sage says it pays for.
- **Security:** Sage cites bank-level encryption and automatic cloud backups. iOS and Android apps cover core features.

## Integrations

Sage highlights **Sage Payroll** (pay runs post straight to your books), **Stripe**, **PayPal**, your bank feeds, and **Shopify** and **WooCommerce** for e-commerce, with more in the Sage Marketplace.

## Trade-offs

- **Start** is single-user.
- Chat-only support with weekday hours.
- A smaller marketplace than QuickBooks Online or Xero.
- Reporting is lighter than Sage 50 or Sage Intacct.

## Sage Accounting vs QuickBooks Online Canada

Choose **Sage Accounting** for lower cost with unlimited users, bilingual support and provincial sales tax handling. Choose **QuickBooks Online** if your bookkeeper uses it or you rely on many third-party apps.

## Verdict

For Canadian small businesses that want accurate books without complexity, especially in French, Sage Accounting Standard is a strong, affordable pick. Add Plus only if you invoice in USD or track stock.
`;

const sagePayroll = `
## The short answer

Sage Payroll is a solid Canadian cloud payroll product that also gives you real HR features on its higher plans. It's designed for businesses with up to about 50 employees (with a hard cap of 150). Choose it when you want payroll and light HR in one no-commitment subscription.

## Pricing (CAD, checked November 2026 on sage.com)

A **$20 monthly base price** plus a fee for each employee, excluding tax. No commitment; cancel any time.

| Plan | Per employee per month | Price with 1 employee | Highlights |
|---|---|---|---|
| Payroll Essentials | $4.50 | $24.50 | Pay runs, CRA compliance, self-serve payslips and T4s, employee records, vacation tracking |
| Payroll Standard | $12 | $32 | Adds onboarding portal, org chart, approval workflows, all leave types, timesheets and overtime |
| Payroll Premium | $18 | $38 | Adds project or daily time logging, shift scheduling and mobile expenses |

**Cost example:** 10 employees on Essentials cost $20 + (10 × $4.50) = **$65 CAD/month**; on Standard, $20 + (10 × $12) = **$140 CAD/month**. At the time of checking, Sage was offering **3 months free** to new customers.

## Compliance coverage

Sage says every plan is CRA-compliant and covers direct deposit, tax filing and payments, year-end **T4 and Relevé 1 (RL-1)** files and slips, garnishment calculations, **Records of Employment**, statements of remittance and payroll reporting. You upload the T4 file through the CRA web portal. Pay frequencies include weekly, bi-weekly, semi-monthly and monthly.

## Capacity

Sage's FAQ says Payroll "is designed for 50 employees" and can be extended to a **maximum of 150**. Larger employers should look at Sage HRMS or Sage HCM.

## HR add-on modules

On the payroll pricing page, Sage lists extra HR modules (first month free): **Core HR from $5**, **Performance $4.25**, **Shift planning $4.25**, **Timesheets $4.25** and **Expenses $2.25** per employee per month, and **Recruitment $265** per month.

## Works with Sage Accounting and Sage 50

Pay runs can post directly to **Sage Accounting**, and Sage adds Accounting from $21 a month when you buy it with Payroll. Payroll journals can also be exported for other accounting software, and Sage documents a migration path from **Sage 50 Canadian Edition** payroll.

## Sage Payroll vs Wagepoint

**Wagepoint** is a strong payroll-only alternative. **Sage Payroll** makes more sense when you want onboarding, timesheets or scheduling in the same product, or you already use Sage Accounting.

## Verdict

A dependable, low-commitment choice for Canadian small businesses. Start on Essentials and move up only when you'll use the HR features. Employers heading past 50 staff should plan their next system.
`;

const sageHr = `
## The short answer

Sage HR is a simple, modular HR system for businesses with up to 250 employees: pay for core HR and leave management, then add performance, timesheets, shift scheduling, expenses or recruitment only if you need them.

## Pricing (checked November 2026 with Sage's own calculators)

**United States (USD):**

| Module | Price |
|---|---|
| Core HR + Leave Management (required; includes HR Advice Basic powered by Mineral) | $6.50 per employee/month |
| Performance | $3.25 per employee/month |
| Timesheets | $3.25 per employee/month |
| Shift Scheduling | $3.25 per employee/month |
| Expenses | $1.75 per employee/month |
| Smart Handbooks Plus (Mineral) | $3.25 per employee/month |
| Recruitment | $210 per month |
| HR Advice Essentials (Mineral) | $105 per month |

**Canada (CAD):**

| Module | Price |
|---|---|
| Core HR + Leave Management | $8.00 per employee/month |
| Performance | $4.50 per employee/month |
| Timesheets | $4.50 per employee/month |
| Shift Scheduling | $4.50 per employee/month |
| Expenses | $2.50 per employee/month |
| Recruitment | $280 per month |

Canadian **Sage Payroll** customers can add Core HR from $5 CAD per employee per month instead.

**Example:** a 25-person US team on Core HR plus Performance pays 25 × ($6.50 + $3.25) = **$243.75 a month**.

There's a **30-day free trial** with no payment details, billing is monthly, and you can cancel the subscription or individual add-ons at any time.

## What you get

- Employee records, teams, managers, locations and an org chart
- Time-off policies, requests and approvals, with a shared team calendar
- Centralized documents with e-signatures, and company announcements
- Onboarding portals
- **HR Advice Basic powered by Mineral** (US) for compliance basics
- iOS and Android apps for requests, approvals and schedules

## Who it fits

Small and mid-sized teams moving HR off spreadsheets, and Canadian businesses already using Sage Payroll or Sage Accounting. Sage says Sage HR is for companies with fewer than 250 employees; its **Sage People** product covers 250–5,000.

## Who should look elsewhere

Organizations with complex HR (multi-country compensation, advanced analytics, large performance programs) should compare **HiBob**, **BambooHR**, **Rippling**, or Sage's own **Sage People** and **Sage HCM**.

## Support

Sage lists online chat support plus a community, instructor-led courses and e-learning.

## Verdict

Sage HR is an easy, transparent way to get the HR basics right. Its published per-module pricing means you won't pay for features you don't use.
`;

const sage100 = `
## The short answer

Sage 100 is a mature, modular ERP for small and midsize US businesses, and Sage itself says it's "best-suited to US-based, single entity businesses" that have outgrown basic accounting. It's strong on inventory, distribution, light manufacturing and US payroll, and now includes an AI help agent.

## What it covers (per Sage)

- **Core financials:** general ledger, AP, AR, bank reconciliation, credit card processing and e-invoicing, plus cash flow predictions.
- **Payroll and time tracking (US):** automatic payroll deductions, PTO, sick leave and overtime tracking, **certified payroll reports**, and job cost labor updates without running payroll.
- **Manufacturing and distribution:** warehouses, purchasing, stock, sales and returns, procurement visibility, and production management with work tickets. Sage says you can track every item or batch from receipt to sale for full traceability and real-time costs.
- **Insights:** custom reports, always-on business intelligence, and **Sage Data & Analytics** dashboards.
- **Customization:** custom documents and messages, paperless workflows and third-party integrations through Sage Marketplace.
- **Sage AI Help Agent:** an in-product assistant that answers how-to questions in the Sage 100 information center.

## Deployment

Sage 100 is traditionally installed on your own servers or hosted by a partner; Sage's customer stories describe companies moving it to the cloud through hosting. If you want true multi-tenant cloud software, compare **Sage Intacct** (with Distribution and Manufacturing Operations) or **Acumatica**.

## Pricing

Sage says pricing is "tailored to your organization's size and specific needs" and arranges a free consultation within 48 hours of a pricing request. Third-party estimates vary widely (about **$50–$250 per user per month**). Get partner quotes and ask what's included.

## Strengths

- Deep distribution and inventory features with batch traceability
- Built-in US payroll with certified payroll reporting
- Modular buying and a large partner network
- Long track record with small and midsize businesses

## Weaknesses

- Best for **single-entity** US businesses (Sage's own words); multi-entity groups should look at Sage Intacct
- Not cloud-native, and the interface is older than cloud rivals
- Quote-only pricing
- Not sold in Canada (it isn't in Sage Canada's lineup)

## Verdict

A practical choice for inventory-heavy, single-entity US businesses comfortable with on-premises or hosted software. Multi-entity or cloud-first buyers should look at Sage Intacct or Acumatica.
`;

const sage300 = `
## The short answer

Sage 300 (formerly Accpac) is Sage's ERP for midsize businesses that run **multiple entities with international operations**. Sage highlights its multi-currency, multi-lingual interface, and it remains popular with Canadian and cross-border companies. It's sold in both the US and Canada.

## What it covers (per Sage)

- **Finance tools:** cloud-enabled, multi-entity and multi-currency financials, with automatic detection of unrecorded transactions, errors and differences during bank reconciliation.
- **CashFlow Analyzer:** a web-based dashboard to forecast cash flow and see balances, AR and AP together.
- **Sales order management, inventory and integrated payments**, including multi-location inventory, returns and adjustments.
- **Sage CRM** and **Sage Data & Analytics** (CFO, AP and sales manager dashboards on live ERP data).
- **Sage AI Help Agent:** an in-product assistant for how-to questions.
- **Ecosystem:** add-ons for EDI, e-commerce, payments, custom reporting, and manufacturing and distribution; **Sage HR** for people management.
- **Deployment:** in-house, or in the cloud through **Sage Partner Cloud**.

## Pricing

Sage says pricing is tailored to your size and needs, with a free consultation after a pricing request. Third-party estimates put subscriptions at about **$75–$200 per user per month**, with implementation of about **$30,000–$250,000** depending on scope. Treat these as rough planning figures.

## Trade-offs

Sage 300 isn't multi-tenant cloud software, and its interface feels older than Sage Intacct or Acumatica. New buyers starting fresh in the cloud should compare those first. Existing Sage 300 customers with heavy multi-currency, multi-company needs often have good reasons to stay.

## Verdict

A reliable option for multi-currency, multi-company operations, especially in Canada, that prefer a partner-supported system with in-house or partner-cloud deployment.
`;

const sageX3 = `
## The short answer

Sage X3 is Sage's ERP for product-centric midsize companies in manufacturing and distribution. Sage describes it as a modern, AI-powered cloud ERP that unifies financials, supply chain and manufacturing, and it's strongest where lot/serial traceability, quality control and multi-site, multi-country operations matter.

## What it covers (per Sage)

- **Finance, supply chain and production** on one platform, from single entities to global multi-entity groups, with real-time global consolidation.
- **Production and logistics:** manufacturing planning, advanced warehouse management (WMS) and **end-to-end batch genealogy**.
- **Global operations:** Sage says X3 runs in **more than 80 countries** with multi-site, multi-currency and multi-country management and global tax handling.
- **AI:** **Sage Copilot** embedded in workflows for real-time alerts, anomalies and natural-language questions.
- **Extensibility:** **GraphQL APIs** and a low-code platform for upgrade-safe customizations.

Sage's outcome claims: automate up to **75% of orders**, up to **50%** higher production efficiency, and up to **30%** less manual work through AI invoice and workflow processing.

## Who it fits

Sage names discrete and process manufacturing, distribution, food and beverage, chemicals and pharmaceuticals, plus services. It "excels in cost-sensitive, compliance-heavy environments" with complex supply chains.

## Deployment

A fully managed **SaaS** offering, plus private cloud and **on-premises** options.

## Implementation

Sage says standard, simpler deployments can go live in **as little as 50 working days** using best-practice templates; multi-site or multi-country rollouts take longer and are often phased.

## Pricing

Quoted by Sage or partners. Third-party estimates put subscriptions around **$100–$200+ per user per month**, with implementations commonly starting around **$75,000** and large multi-site projects costing far more.

## Trade-offs

- Quote-only pricing
- Complex rollouts still need experienced partners
- More than small manufacturers or finance-led organizations need: those get faster value from **Sage Intacct** with Distribution and Manufacturing Operations

## Verdict

A capable, global choice for complex manufacturing and distribution, especially regulated process industries. Start with a standard deployment scope and phase additional sites.
`;

const sage300cre = `
## The short answer

Sage 300 Construction and Real Estate (Sage 300 CRE, formerly Timberline) is Sage's established system for contractors, developers and property managers. Sage calls it "the market leader in end-to-end construction and property management software." Its depth is real; its desktop-era roots are the main drawback.

## What it covers (per Sage)

- **Project management:** spot risks early and protect project profit, with tools to manage subcontractor and vendor risk.
- **Service operations and field work:** a dispatch board, service and preventive-maintenance agreements, technician work-order entry in the field, a customer service portal, and **Sage Field Operations** for assignments, work orders, quotes, equipment, site history and time.
- **Real estate management:** lease administration with flexible lease options across many property types.
- **Document management:** **Sage Paperless Construction** stores and routes drawings, RFIs, invoices, leases and contracts with an audit trail.
- **Reporting:** more than **1,400 prebuilt report formats**, custom reports, built-in inquiries, and add-ons such as **MyAssistant** (automated alerts and report delivery) and **Office Connector** for Excel.
- **Sage Construction Management** for bidding and project delivery.

## Pricing

Quote-based through Sage and construction partners. Sage notes that **subscription pricing is available**. We haven't found a reliable public estimate. Sage Business Care support plans are sold separately.

## Who it fits

Midsize and large contractors, developers and property managers who want construction accounting, service operations and property management in one long-established system.

## Sage 300 CRE vs Sage Intacct Construction

Choose **Sage 300 CRE** if you need its service, property and reporting depth and prefer an installed or hosted system. Choose **Sage Intacct Construction** for native cloud access, multi-entity reporting, automated WIP entries and Procore integration.

## Verdict

A powerful system for established contractors and property managers. New buyers who want cloud-native software should evaluate Sage Intacct Construction first.
`;

const sage100contractor = `
## The short answer

Sage 100 Contractor is an all-in-one system that Sage says "manages all phases of construction and service management in one simple, out-of-the-box solution" for small to mid-sized contractors.

## What it covers (per Sage)

- **Job cost and project information** with customizable dashboards and industry-specific reports.
- **Integrated estimating:** export budgets, proposals, subcontracts and purchase orders directly.
- **Construction compliance:** **certified payroll**, **AIA billings** and **lien waivers** in one tool.
- **Service management** alongside project work.
- **Add-ons:** **Sage Construction Management** (bids, team collaboration, project delivery), **Sage Paperless Construction** and **Sage Estimating**.

## Who it fits

Residential, commercial and specialty contractors that have outgrown QuickBooks or Sage 50. Sage publishes a QuickBooks comparison chart and positions it as the next step for contractors leaving Sage 50.

## Pricing

Quote-based through Sage or resellers; no public price list. Sage Business Care support plans are sold separately.

## Support and training

Sage University (on-demand and instructor-led), the Sage Knowledgebase with 24/7 access to articles and downloads, and the Community Hub.

## Trade-offs

It's an installed or hosted product rather than cloud-native, and it isn't built for multi-entity groups. Larger contractors should compare **Sage Intacct Construction** or **Sage 300 CRE**. It's sold in both the US and Canada.

## Verdict

A practical step up from general accounting for smaller contractors who want job costing, certified payroll, AIA billing and service management in one system.
`;

export const sageReviewBodies: Record<string, string> = {
  "sage-intacct": intacct,
  "sage-intacct-construction": intacctConstruction,
  "sage-50": sage50,
  "sage-accounting": sageAccounting,
  "sage-payroll": sagePayroll,
  "sage-hr": sageHr,
  "sage-100": sage100,
  "sage-300": sage300,
  "sage-x3": sageX3,
  "sage-300-cre": sage300cre,
  "sage-100-contractor": sage100contractor,
};
