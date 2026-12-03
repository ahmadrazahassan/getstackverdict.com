// Brand and editorial configuration. Change values here, not in components.

// The live domain. Set NEXT_PUBLIC_SITE_DOMAIN in production; the email addresses follow it.
const domain = process.env.NEXT_PUBLIC_SITE_DOMAIN ?? "getstackverdict.com";

export const site = {
  name: "GetStackVerdict",
  domain,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  tagline: "Independent business software reviews for US and Canadian companies",
  description:
    "Independent, research-driven reviews of accounting, ERP, payroll, HR and construction software for US and Canadian businesses. Real pricing in USD and CAD, transparent scoring, no paid rankings.",
  scoreName: "Verdict Score",
  awardName: "Top Pick",
  editorialYear: 2026,
  owner: { name: "Kinza Shahzad", role: "Founder and owner" },
  contactEmail: `info@${domain}`,
  helloEmail: `hello@${domain}`,
  partnersEmail: `partners@${domain}`,
  editorialTeam: "GetStackVerdict Editorial Team",
  disclosureShort:
    "We may earn a commission when you visit a vendor through our links. This never changes our rankings.",
} as const;

export type SiteConfig = typeof site;
