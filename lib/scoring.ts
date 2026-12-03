import type { CriterionKey, Product } from "./types";

export const CRITERIA: { key: CriterionKey; label: string; weight: number; measures: string }[] = [
  { key: "functionality", label: "Functionality & depth", weight: 0.25, measures: "Core workflows, reporting, automation and industry features" },
  { key: "ease_of_use", label: "Ease of use", weight: 0.15, measures: "Navigation, learning curve and time to complete common tasks" },
  { key: "value", label: "Value for money", weight: 0.15, measures: "Three-year cost for a reference company versus the category median" },
  { key: "implementation", label: "Implementation", weight: 0.1, measures: "Time to go live, partner availability and migration tools" },
  { key: "support", label: "Customer support", weight: 0.1, measures: "Channels, North American hours, documentation and training" },
  { key: "integrations", label: "Integrations", weight: 0.1, measures: "Native integrations, marketplace depth and API quality" },
  { key: "scalability", label: "Scalability", weight: 0.05, measures: "Multi-entity, multi-currency (USD/CAD) and volume limits" },
  { key: "security", label: "Security & compliance", weight: 0.05, measures: "SOC reports, permissions, audit trail, GAAP/IFRS support" },
  { key: "na_fit", label: "North American fit", weight: 0.05, measures: "US and Canadian tax and payroll support, CAD billing, French UI" },
];

export const METHODOLOGY_VERSION = "1.0";

/** Single source of truth for the overall score. Integer, 0–100. */
export function overallScore(p: Pick<Product, "scores">): number {
  const total = CRITERIA.reduce((sum, c) => sum + p.scores[c.key] * c.weight, 0);
  return Math.round(total);
}

export function scoreLabel(score: number): string {
  if (score >= 85) return "Excellent";
  if (score >= 80) return "Very good";
  if (score >= 75) return "Good";
  if (score >= 65) return "Fair";
  return "Limited";
}
