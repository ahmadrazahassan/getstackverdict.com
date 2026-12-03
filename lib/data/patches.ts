import type { PricingPlan, Product, Source } from "@/lib/types";

/*
 * Verified pricing updates, third-party cost estimates and sources for non-Sage products.
 * Kept separate so every number's provenance is easy to audit and refresh.
 */

const CHECKED = "2026-11-28";
const src = (label: string, url: string): Source => ({ label, url });

export const LOGOS: Record<string, string> = {
  "quickbooks-online": "/logos/quickbooks.png",
  "quickbooks-enterprise": "/logos/quickbooks.png",
  "quickbooks-payroll": "/logos/quickbooks.png",
  xero: "/logos/xero.svg",
  freshbooks: "/logos/freshbooks.png",
  "zoho-books": "/logos/zoho.png",
  wave: "/logos/wave.png",
  netsuite: "/logos/netsuite.svg",
  "dynamics-365-business-central": "/logos/microsoft.png",
  acumatica: "/logos/acumatica-mark.svg",
  onpay: "/logos/onpay.png",
  rippling: "/logos/rippling.svg",
  "adp-run": "/logos/adp.png",
  "paychex-flex": "/logos/paychex.png",
  wagepoint: "/logos/wagepoint.png",
  bamboohr: "/logos/bamboohr-mark.svg",
  hibob: "/logos/hibob.png",
  "foundation-software": "/logos/foundation.svg",
  "blackbaud-financial-edge-nxt": "/logos/blackbaud.png",
  // November 2026 additions: official logos from each vendor's own site
  odoo: "/logos/odoo.svg",
  "sap-business-one": "/logos/sap.svg",
  paycor: "/logos/paycor-mark.png",
  paylocity: "/logos/paylocity-mark.svg",
  "employment-hero": "/logos/employment-hero.png",
  "viewpoint-spectrum": "/logos/trimble.svg",
  aplos: "/logos/aplos.png",
  "mip-fund-accounting": "/logos/mip.png",
  // gusto: official site blocks automated access; monogram used until a press-kit logo is added
};

type Patch = Partial<Product> & { addPlans?: PricingPlan[] };

export const PATCHES: Record<string, Patch> = {
  "quickbooks-online": {
    sources: [src("QuickBooks pricing (Intuit US)", "https://quickbooks.intuit.com/pricing/"), src("QuickBooks price changes notice (Intuit)", "https://quickbooks.intuit.com/r/product-update/quickbooks-price-changes/"), src("QuickBooks Online Canada pricing (Intuit)", "https://quickbooks.intuit.com/ca/pricing/")],
  },
  xero: {
    pricingNote: "US prices rose October 1, 2026; Canadian CAD prices rose April 1, 2026. Prices exclude tax and optional add-ons.",
    addPlans: [
      { name: "Starter", market: "CA", amount: 25, currency: "CAD", unit: "month", billing: "monthly", highlights: ["Unlimited users", "Bank reconciliation", "Invoices and quotes", "GST/HST tracking"] },
      { name: "Standard", market: "CA", amount: 60, currency: "CAD", unit: "month", billing: "monthly", highlights: ["Unlimited users", "Bulk reconciliation", "Bills and payments", "Short-term cash flow"] },
      { name: "Premium", market: "CA", amount: 80, currency: "CAD", unit: "month", billing: "monthly", highlights: ["Unlimited users", "Multi-currency", "Projects", "Expenses and analytics"] },
    ],
    sources: [src("Xero US pricing", "https://www.xero.com/us/pricing/"), src("Xero Canada pricing", "https://www.xero.com/ca/pricing-plans/"), src("Xero Canada price change notice", "https://www.xero.com/ca/pricing-plans/partner-update/")],
  },
  freshbooks: {
    pricingNote: "Prices increased March 5, 2026. Additional team members cost $11/month each (US). Canadian Lite is $26 CAD/month per FreshBooks; confirm Plus and Premium CAD prices on FreshBooks' site.",
    addPlans: [{ name: "Lite", market: "CA", amount: 26, currency: "CAD", unit: "month", billing: "monthly", highlights: ["Up to 5 billable clients", "Unlimited invoices", "Expense tracking", "GST/HST on invoices"] }],
    sources: [src("FreshBooks pricing", "https://www.freshbooks.com/pricing"), src("FreshBooks 2026 price change FAQ", "https://www.freshbooks.com/faq-price-change")],
  },
  "zoho-books": { sources: [src("Zoho Books US pricing", "https://www.zoho.com/us/books/pricing/")] },
  wave: { sources: [src("Wave Pro plan", "https://www.waveapps.com/pro"), src("Wave pricing", "https://www.waveapps.com/pricing")] },
  netsuite: {
    priceEstimate: {
      summary: "Oracle doesn't publish NetSuite prices. These third-party ranges are for budgeting, not quotes.",
      rows: [
        { label: "Base platform license", value: "About $999 per month (higher editions cost more)" },
        { label: "Full user licenses", value: "About $129–$199 per user per month" },
        { label: "Employee self-service users", value: "About $15–$25 per user per month" },
        { label: "Small business (10 users, core ERP)", value: "About $3,000–$5,000 per month" },
        { label: "Mid-market (50 users, ERP + CRM + e-commerce)", value: "About $10,000–$25,000 per month" },
      ],
      sources: [src("Vendr: NetSuite buyer guide", "https://www.vendr.com/buyer-guides/netsuite"), src("ERP Research: NetSuite pricing", "https://erpresearch.com/en-us/netsuite-pricing")],
    },
    sources: [src("NetSuite pricing overview (Oracle)", "https://www.netsuite.com/portal/pricing.shtml"), src("Vendr: NetSuite buyer guide", "https://www.vendr.com/buyer-guides/netsuite")],
  },
  "dynamics-365-business-central": {
    sources: [src("Business Central pricing (Microsoft US)", "https://www.microsoft.com/en-us/dynamics-365/products/business-central/pricing"), src("Business Central price update (Microsoft)", "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2025/05/06/new-microsoft-dynamics-365-business-central-pricing-effective-november-2025/")],
  },
  acumatica: {
    priceEstimate: {
      summary: "Acumatica doesn't publish a price list; it prices by resources and modules rather than users. Partner and third-party estimates:",
      rows: [
        { label: "Entry: General Business Edition", value: "About $6,396 per year (up to 10 users, 1,000 transactions/month)" },
        { label: "Small business with 1–2 modules", value: "About $12,000–$25,000 per year" },
        { label: "Implementation (mid-market)", value: "About $40,000–$150,000" },
      ],
      sources: [src("Cargas (Acumatica partner): pricing", "https://cargas.com/software/acumatica/pricing/"), src("ERP Research: Acumatica pricing", "https://erpresearch.com/pricing/acumatica")],
    },
    sources: [src("Acumatica pricing (Acumatica)", "https://www.acumatica.com/acumatica-pricing/"), src("Cargas: Acumatica pricing", "https://cargas.com/software/acumatica/pricing/")],
  },
  gusto: { sources: [src("Gusto pricing", "https://gusto.com/product/pricing")] },
  onpay: { sources: [src("OnPay pricing", "https://onpay.com/payroll-software/costs-pricing"), src("OnPay help: pricing", "https://help.onpay.com/hc/en-us/articles/200108067-OnPay-Pricing")] },
  rippling: {
    priceEstimate: {
      summary: "Rippling publishes only a starting price; modules are quoted.",
      rows: [
        { label: "Platform (advertised starting price)", value: "About $8 per user per month" },
        { label: "Typical with HR, payroll and benefits modules", value: "About $20–$35 per employee per month" },
      ],
      sources: [src("Rippling pricing", "https://www.rippling.com/pricing"), src("CostBench: Rippling", "https://www.costbench.com/software/hr/rippling/")],
    },
    sources: [src("Rippling pricing", "https://www.rippling.com/pricing")],
  },
  "adp-run": {
    priceEstimate: {
      summary: "ADP doesn't publish RUN prices. Reported third-party figures (not confirmed by ADP):",
      rows: [
        { label: "Essential package", value: "About $79 per month + $4 per employee" },
        { label: "10-person team, typical all-in", value: "About $150–$250 per month" },
        { label: "Enhanced, Complete, HR Pro", value: "Custom quotes" },
      ],
      sources: [src("Tech.co: ADP pricing guide", "https://tech.co/hr-software/adp-pricing-guide"), src("ADP RUN packages (ADP)", "https://www.adp.com/what-we-offer/payroll/payroll-for-1-49-employees/payroll-packages.aspx")],
    },
    sources: [src("RUN Powered by ADP (ADP)", "https://www.adp.com/what-we-offer/products/run-powered-by-adp.aspx")],
  },
  "paychex-flex": {
    priceEstimate: {
      summary: "Paychex asks you to request pricing. Third-party estimates are directional only:",
      rows: [
        { label: "Flex Select", value: "About $47 per month + $3 per employee" },
        { label: "Flex Pro", value: "About $95 per month + $3 per employee" },
        { label: "Flex Enterprise", value: "Custom quote" },
      ],
      sources: [src("Capterra: Paychex Flex pricing", "https://www.capterra.com/p/119841/Paychex-Flex/pricing/"), src("Paychex: compare packages", "https://go.paychex.com/compare")],
    },
    sources: [src("Paychex payroll (Paychex)", "https://www.paychex.com/payroll")],
  },
  wagepoint: { sources: [src("Wagepoint pricing", "https://wagepoint.com/pricing")] },
  bamboohr: {
    pricingModel: "per_user",
    pricingStatus: "checked",
    pricingSource: "https://www.bamboohr.com/pricing/",
    pricingCheckedAt: CHECKED,
    pricingNote: "Per-employee prices apply to companies with more than 25 employees; companies with 25 or fewer pay a flat monthly rate starting at $250. Payroll, benefits administration and time tracking are priced separately.",
    plans: [
      { name: "Core", market: "US", amount: 10, currency: "USD", unit: "employee_month", highlights: ["Employee records", "Onboarding and offboarding", "Time off", "Reporting"], note: "25 or fewer employees: flat from $250/month" },
      { name: "Pro", market: "US", amount: 17, currency: "USD", unit: "employee_month", highlights: ["Everything in Core", "Performance management", "Employee engagement tools"] },
      { name: "Elite", market: "US", amount: 25, currency: "USD", unit: "employee_month", highlights: ["Everything in Pro", "BambooHR's most complete HR package"] },
    ],
    sources: [src("BambooHR pricing", "https://www.bamboohr.com/pricing/")],
  },
  hibob: {
    priceEstimate: {
      summary: "HiBob doesn't publish prices. Third-party estimates:",
      rows: [
        { label: "Core HR", value: "About $5–$10 per employee per month" },
        { label: "Fuller suites (performance, compensation, time)", value: "About $16–$25 per employee per month" },
      ],
      sources: [src("Vendr: HiBob pricing data", "https://www.vendr.com/marketplace/hibob"), src("CostBench: HiBob", "https://www.costbench.com/software/hr/hibob/")],
    },
    sources: [src("HiBob pricing", "https://www.hibob.com/pricing/")],
  },
  "foundation-software": { sources: [src("Foundation Software", "https://www.foundationsoft.com/")] },
  "blackbaud-financial-edge-nxt": { sources: [src("Blackbaud Financial Edge NXT", "https://www.blackbaud.com/products/blackbaud-financial-edge-nxt")] },
};
