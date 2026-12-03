# MASTER BUILD PROMPT: {{BRAND_NAME}}, B2B Software Reviews for the United States & Canada

> **How to use this file**
> 1. Fill in the placeholder table in §0 first. Every `{{PLACEHOLDER}}` must have a real value before you build.
> 2. Paste this whole file into your AI coding agent (Claude Code, Cursor, etc.) and attach the 9 reference screenshots.
> 3. Build **phase by phase** (§22). Don't start a phase until the previous phase meets its acceptance criteria.
> 4. Use `02_IMAGE_PROMPTS.md` for every photo and illustration on the site.
>
> Research date: **November 28, 2026.** Package versions in §5 were checked against npm that day. The Sage affiliate facts in §4 were read from sage.com that day.

---

## 0. Placeholders (fill these in before you build)

| Placeholder | Meaning | Example |
|---|---|---|
| `{{BRAND_NAME}}` | Site name (wordmark) | "StackVerdict" |
| `{{DOMAIN}}` | Production domain | stackverdict.com |
| `{{LEGAL_ENTITY}}` | Company that owns the site | StackVerdict Media LLC |
| `{{MAILING_ADDRESS}}` | Physical mailing address. CASL and CAN-SPAM require it in every email. | 123 Main St, Suite 400, Austin, TX 78701 |
| `{{CONTACT_EMAIL}}` | Public contact | hello@{{DOMAIN}} |
| `{{PRIVACY_OFFICER}}` | Named privacy officer. Quebec Law 25 requires one. | Name + email |
| `{{AWARD_NAME}}` | Your own annual award program | "Top Picks" |
| `{{SCORE_NAME}}` | Your own editorial score name | "{{BRAND_NAME}} Score" |
| `{{EDITORIAL_YEAR}}` | Year used in "Best X of YYYY" titles. Change it only after a real re-review. | 2027 |
| `{{SAGE_IMPACT_LINKS}}` | Tracking links from the Impact dashboard once you're approved | per product, per market |

---

## 1. Your role

You are three senior people working as one team:

1. **Staff full-stack engineer** (Next.js App Router, React Server Components, TypeScript, Postgres/Supabase, Vercel). You write production code that is typed, tested, accessible and fast. You never leave TODOs in shipped code.
2. **Senior North American B2B content strategist.** You have spent years writing and editing software reviews for US and Canadian finance, HR and operations buyers. You know GAAP, ASC 606, 1099/W-2, multi-entity consolidation, CRA, GST/HST/PST/QST, T4/ROE and provincial payroll. You write like an expert who has used the products, not like a marketer.
3. **Affiliate marketing lead.** You know where commercial-intent clicks come from (reviews, "vs" pages, pricing pages, "best X for Y" lists, alternatives). You place CTAs where they convert. You stay inside FTC, Competition Bureau of Canada and network rules. You never trade credibility for a click.

### Rules of engagement
- **The current docs win.** Before writing framework code, read the docs for the *installed* version (Next.js 16.x, Tailwind 4.x, Supabase, etc.). If this prompt conflicts with current stable docs, follow the docs and leave a one-line code comment explaining the deviation.
- **Never invent facts.** Prices, features, integrations, availability, review counts, ratings, stats, customer numbers and quotes must come from a verifiable source, and the source URL and date must be stored. If you don't know something, write `NEEDS_VERIFICATION` in the seed data. Don't guess.
- **Never fake social proof.** No fabricated user reviews, star ratings, review counts, testimonials, "advisor" personas, author personas, Trustpilot badges or visitor counts. (The FTC's rule on fake reviews, 16 CFR Part 465, and Canada's Competition Act both apply.)
- **Build an original design.** The reference screenshots show *layout patterns* to learn from. Don't copy Software Advice's branding, trademarks ("FrontRunners"), copy, colors or assets.
- **Ask only when you're blocked.** Otherwise make the senior call, write it down in `/docs/decisions.md`, and keep going.

---

## 2. Project brief

| Item | Decision |
|---|---|
| **What** | A B2B software reviews and buying-guides website: category rankings ("Best Accounting Software of {{EDITORIAL_YEAR}}"), in-depth product reviews, pricing breakdowns, head-to-head comparisons, alternatives pages, buyer's guides, a shortlist wizard and real user reviews. |
| **Audience** | Owners, controllers, CFOs, finance managers, HR/payroll leads, ops managers and accountants at **small and mid-sized businesses (1–1,000 employees)** in the **United States and Canada**. |
| **Markets** | United States (primary, site root) · Canada (secondary, Canada-specific pages under `/ca/`). No other countries are targeted. |
| **Language** | **US English (`en-US`)** everywhere: spelling, grammar and conventions. Canadian *proper nouns* keep their official names (e.g., "Canada Revenue Agency", "Record of Employment"). |
| **Currency** | **USD** for the US market, **CAD** for the Canada market. Never show GBP, EUR, SGD or any other currency. (Screenshot 2 of the reference shows exactly this mistake.) |
| **Business model** | Affiliate commissions (Sage first, see §4; more networks later) plus, later, vendor listings that are *clearly labeled*. Rankings are never for sale. |
| **Feel** | Like a big, trusted company site (Software Advice, G2 and NerdWallet in information density, Stripe and Apple in polish). Clean, calm and data-first. It must not look like a template. |
| **North star** | Help a buyer confidently shortlist 2–4 products in under 5 minutes, then click through to the vendor that fits them. |
| **Success metrics** | Outbound affiliate CTR from money pages ≥ 8%, Lighthouse ≥ 95 in every category, Core Web Vitals "Good" at p75, and zero factual errors reported per published review. |

---

## 3. Non-negotiables (hard rules)

1. **No pill shapes.** `rounded-full` is banned everywhere except avatars, radio inputs and the toggle-switch thumb. Header, nav, buttons, chips, tabs, inputs, badges and carousel indicators use the radius tokens in §9.5. Enforce this with a lint rule (§21).
2. **No "AI-cliché" icons or emoji in the UI.** Banned: sparkle/sparkles, stars-as-decoration, zap/lightning, rocket, magic wand, robot, brain, atom, fire, crown, gem/diamond, confetti and party popper. Use relatable, literal, outline icons with **no background container** (§9.7). Enforce this with `no-restricted-imports`.
3. **Only three font families**: Outfit, Work Sans and Nunito Sans (§9.3). No Inter, Geist, Arial or `system-ui` stacks in the tokens.
4. **Use only the brand palette** (§9.2). Its tints and shades are derived from the four brand colors. The only functional extras are a star-rating amber and a danger red.
5. **Affiliate disclosure** sits above the first affiliate link on every page that has one (FTC "clear and conspicuous" standard).
6. **Every price stores** its currency, billing unit, `verified_at` date and `source_url`.
7. **WCAG 2.2 AA** throughout.
8. **Sorting never defaults to "Sponsored".** The default sort is `{{SCORE_NAME}}`. Any paid placement is labeled "Sponsored" right on the unit.
9. **One source of truth for each number.** A product's rating, review count and score must be identical everywhere they appear. (The reference shows 4.85 (4321), 4.8 (4330) and 4.9 (4321) for the same product. Don't repeat that.)
10. **Mobile first.** Every template is designed at 375px first, then scaled up.

---

## 4. Sage affiliate program, US & Canada (the monetization anchor)

### 4.1 Facts from the official pages (sage.com/en-us and sage.com/en-ca → Support → Affiliate Program, read Nov 28, 2026)

| Topic | What Sage says |
|---|---|
| Regional program | **"USA & Canada"**: "Traffic for the USA & Canada", "Focus on Medium and Small (CA only) businesses" |
| Network | **Impact.com** (brand: *Sage Software Inc North America*). You get tracking links, a real-time dashboard and payouts through Impact. |
| What earns commission | "whenever someone clicks it and **signs up for Sage Intacct**, you'll earn commissions based on our structured pay-out rates" |
| Tiers | **Sage Affiliate Partner**: competitive base rate, open to all approved partners, US & CA. Benefits: Affiliate Resource Hub, tracking and reporting dashboard, promotional assets (banners, copy templates), regular program updates. **Strategic Affiliate Partner**: higher commissions plus bonuses at **"50+ qualified actions/mo"**. Adds a dedicated affiliate manager, advanced performance insights, quarterly business reviews and custom partnership opportunities. |
| Who they want | "Comparison sites", "media publishers, and performance marketers"; businesses active in finance, SaaS and business tech; B2B content creators |
| Cost / limits | Free to join, no earnings cap |
| Payment | Monthly through Impact, once you reach the minimum payout threshold |
| Assets | Branded materials, banners, email templates, specialized content, webinars |
| Contact | affiliates@sage.com |
| **Not published** | Commission rates, cookie window, the exact definition of a "qualified action", brand-bidding/trademark rules, coupon rules |

### 4.2 What this means for the build (senior affiliate decisions)
- **US money product = Sage Intacct** (mid-market cloud financials). Intacct is sold through demos and quotes, not self-serve. So its CTAs read **"Get a Demo"** or **"Get Pricing"**, never "Try for Free". The qualifying action is most likely a demo request or lead. Confirm this in the Impact contract.
- **Canada adds small business.** The CA program focuses on small businesses too, so Sage's small-business products (Sage Accounting, Sage Payroll, Sage 50 for Canada) may also pay commission there. **Confirm in Impact which products are commissionable in CA** before adding CA affiliate links.
- **Route CTAs by market.** An `affiliate_links` row is keyed by *product × market*. A US visitor on the Sage Accounting page (if Sage doesn't commission it in the US) sees a plain, non-affiliate "Visit Website" link, or no CTA at all.
- **Aim for Strategic tier early.** Sage rewards volume above 50 qualified actions a month, so build bottom-of-funnel pages first (§14.10) and track every click with a sub-ID (§15).
- **Ask Sage about these before launch** (they aren't on the public page): brand-keyword bidding in paid search, use of Sage trademarks and logos, coupon or "discount" claims, the cookie window, and lead-quality rules. Record the answers in `affiliate_programs.restrictions`.
- **Stay editorially independent.** Sage products are ranked by the same methodology as everyone else. If Sage Intacct isn't the best pick for a segment, say so. Honest rankings are what make the affiliate clicks convert over time.

### 4.3 Sage product map (verify availability per market before publishing)

| Product | Segment | US | CA | Likely affiliate value |
|---|---|---|---|---|
| Sage Intacct (+ Construction, Real Estate, Nonprofit, Healthcare, Professional Services, SaaS editions) | Mid-market cloud financials | ✅ | ✅ | **Primary (US + CA)** |
| Sage Accounting | Small business cloud accounting | Verify | ✅ | CA (confirm) |
| Sage Payroll | Small business payroll | Verify | ✅ | CA (confirm) |
| Sage 50 (US and Canadian editions are different products) | Desktop SMB accounting | ✅ | ✅ | Confirm |
| Sage 100 / Sage 300 / Sage X3 | ERP, distribution, manufacturing | ✅ | ✅ | Confirm |
| Sage 300 Construction and Real Estate | Construction accounting | ✅ | Verify | Confirm |
| Sage HR | HR | ✅ | ✅ | Confirm |

---

## 5. Tech stack (latest stable, checked on npm Nov 28, 2026)

| Layer | Choice | Version |
|---|---|---|
| Runtime | Node.js Active LTS | 24.x (Next requires ≥ 20.9; supabase-js requires ≥ 22) |
| Package manager | pnpm | 12.x |
| Framework | **Next.js** (App Router, Turbopack, Cache Components, React Compiler) | **16.4.x** |
| UI runtime | React / React DOM | 19.3.x |
| Language | TypeScript (strict) | **7.0.x** if Next 16.4's type-check supports it. Otherwise pin **6.0.x**. Check the Next.js docs and decide in `/docs/decisions.md`. |
| Styling | Tailwind CSS v4 (CSS-first `@theme`) + `@tailwindcss/postcss` | 4.3.x |
| Primitives | shadcn/ui CLI + `radix-ui` (restyled to our tokens; no stock shadcn look) | shadcn 4.x, radix-ui 1.8.x |
| Backend | **Supabase** (Postgres, Auth, Storage, RLS) via `@supabase/supabase-js` + `@supabase/ssr`; Supabase CLI for migrations and types | supabase-js 2.119.x, ssr 0.12.x, CLI 3.x |
| Validation | Zod | 4.x |
| Forms | react-hook-form + @hookform/resolvers | 7.92.x / 7.x |
| URL state | nuqs (filters, sort, pagination, compare) | 2.10.x |
| Charts | Recharts | 3.11.x |
| Motion | `motion` (import from `motion/react`) | 14.x |
| Icons | **@phosphor-icons/react** (use the SSR entry `@phosphor-icons/react/dist/ssr` in Server Components) | 2.1.x |
| Carousels | embla-carousel-react | 8.6.x |
| Toasts | sonner | 2.x |
| MDX | next-mdx-remote (RSC) with a whitelisted component map | 6.x |
| Email | Resend + React Email | resend 6.x |
| Bot protection | Cloudflare Turnstile (`@marsidev/react-turnstile`) on all public forms | 1.6.x |
| Rate limiting | @upstash/ratelimit (Upstash Redis through the Vercel Marketplace) | 2.2.x |
| Env validation | @t3-oss/env-nextjs | 0.13.x |
| Analytics | @vercel/analytics + @vercel/speed-insights (cookieless); PostHog (`posthog-js`) only after consent | 2.x / 1.4xx |
| Errors | @sentry/nextjs | 11.x |
| Dates | date-fns | 4.x |
| Testing | Vitest, Playwright, @axe-core/playwright, Lighthouse CI | 5.1.x / 1.65.x / 4.14.x |
| Lint/format | ESLint 10 flat config + eslint-config-next 16 + Prettier 3 + prettier-plugin-tailwindcss | — |
| Hosting | Vercel (geo headers, Cron, preview deployments). Supabase region `us-east-1` (see §17 for the Quebec data-transfer note). | — |

**Version rule:** run `pnpm create next-app@latest`, then `pnpm add <pkg>@latest` for everything else. Commit the lockfile. Don't add any dependency that isn't in this table without writing the reason in `/docs/decisions.md`.

**Next.js 16 specifics to use** (confirm against the docs):
- `cacheComponents: true` (Partial Prerendering: static shell plus dynamic islands in `<Suspense>`)
- `"use cache"` with `cacheTag()` / `cacheLife()`
- `revalidateTag(tag, 'max')` from admin saves, `updateTag()` in Server Actions where the editor must read their own write
- `proxy.ts` (it replaced `middleware.ts`)
- `reactCompiler: true`
- Async `params` / `searchParams`
- Turbopack for both dev and build
- Run ESLint through its own CLI (`next lint` is gone)

---

## 6. Architecture

### 6.1 Rendering and caching strategy
- **Public pages** (home, category, product, compare, guides) are **static shells** with cached data functions (`"use cache"` + `cacheTag('product:<slug>')`, `cacheTag('category:<slug>')`). Revalidate on admin save, plus a nightly safety revalidation.
- **Dynamic islands** wrapped in `<Suspense>` with skeletons:
  - market-aware price (reads the `market` cookie)
  - user state (heart/saved, signed-in menu)
  - compare tray
  - consent banner
- Cached functions use a **cookie-less public Supabase client** (publishable key, no session). Code that depends on auth uses the `@supabase/ssr` server client, and only inside dynamic islands.
- **Route Handlers** cover `/go/[slug]` (affiliate redirect), `/api/search`, `/api/impact/webhook`, and `/api/cron/*`. **Server Actions** handle every form (review, shortlist, newsletter, admin CRUD).

### 6.2 Market system (US / CA)
- `proxy.ts` reads `x-vercel-ip-country`. If there's no `market` cookie, it sets `market=CA` for Canadian visitors and `market=US` for everyone else. It **never redirects by IP** (redirecting would break Googlebot and the user's own choice).
- **Market switcher** in the sub-bar and footer: "United States (USD)" / "Canada (CAD)". It writes the cookie and does a soft refresh.
- **Canada banner** (dismissible) for CA visitors on US-root pages: "Browsing from Canada? See CAD pricing and Canada-specific picks →".
- **Canada-specific content** lives at `/ca/...` (e.g., `/ca/accounting-software`, `/ca/payroll-software`). These are real, separately written pages, not duplicates: CRA, GST/HST/QST, provincial payroll, French-language availability, CAD pricing.
- **hreflang:** `en-US` ↔ `en-CA` pairs only where both versions exist, plus `x-default` → US.
- **Currency formatting** goes through one utility, `formatPrice({ amount, currency, unit, period })`:
  - US: `Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })` → "$29.00"
  - CA: `Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' })` → "$39.00" with a visible "CAD" suffix
  - If a vendor bills Canadians in USD, show "US$29.00 (billed in USD)".
  - Units always read: "/user/month", "/month", "/year", "Custom quote".
- **Dates** use the US format "November 28, 2026". **Numbers** use "1,043". **Phone numbers** use "(555) 555-0123".

### 6.3 Folder structure
```
/app
  /(site)/layout.tsx                 header, sub-bar, disclosure, footer
  /(site)/page.tsx                   home
  /(site)/[category]/page.tsx        "Best X Software of YYYY"
  /(site)/[category]/[segment]/page.tsx   e.g. /accounting-software/construction
  /(site)/reviews/[product]/page.tsx       product review
  /(site)/reviews/[product]/pricing/page.tsx
  /(site)/reviews/[product]/user-reviews/page.tsx
  /(site)/reviews/[product]/alternatives/page.tsx
  /(site)/compare/[pair]/page.tsx    /compare/sage-intacct-vs-netsuite
  /(site)/compare/page.tsx           compare tool (?p=a,b,c)
  /(site)/guides/[slug]/page.tsx
  /(site)/ca/...                     Canada-specific mirrors of hubs
  /(site)/categories/page.tsx
  /(site)/shortlist/page.tsx         wizard
  /(site)/write-a-review/[product]/page.tsx
  /(site)/authors/[slug]/page.tsx
  /(site)/(trust)/methodology|how-we-make-money|editorial-policy|about|contact|for-vendors
  /(site)/(legal)/privacy|terms|cookies|do-not-sell-or-share|accessibility
  /(account)/account/...             saved, reviews, settings
  /(admin)/admin/...                 role-gated CMS
  /go/[slug]/route.ts                affiliate redirect + click log
  /api/...                           search, webhooks, cron
  /sitemap.ts  /robots.ts  /opengraph-image.tsx
/components/ui        primitives (Button, Chip, Tabs, ...)
/components/site      Header, MegaMenu, Footer, ...
/components/review    ProductCard, ScoreBar, ProsCons, ...
/components/charts    RatingDistribution, ValueMap, CostCalculator, ...
/components/mdx       whitelisted MDX components
/lib/supabase         public.ts, server.ts, admin.ts (secret key, server-only)
/lib/market.ts  /lib/format.ts  /lib/seo.ts  /lib/affiliate.ts  /lib/scoring.ts
/supabase/migrations  /supabase/seed  /content (seed MDX)  /docs  /tests
```

### 6.4 Environment variables (validated with @t3-oss/env-nextjs)
`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SECRET_KEY` (server only), `RESEND_API_KEY`, `TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `IMPACT_ACCOUNT_SID`, `IMPACT_AUTH_TOKEN`, `IP_HASH_SALT`, `NEXT_PUBLIC_POSTHOG_KEY`, `SENTRY_DSN`, `CRON_SECRET`.

---

## 7. Supabase backend

### 7.1 Setup
- Two Supabase projects (staging, production). Local dev uses `supabase start`.
- **Keys:** the new **publishable** key (`sb_publishable_…`) goes to the client and the public server client. The **secret** key (`sb_secret_…`) is server-only, imported only from `/lib/supabase/admin.ts`, which carries `import 'server-only'`.
- **Migrations:** `supabase migration new <name>` for every schema change. Never edit the schema from the dashboard.
- **Types:** `supabase gen types typescript` → `/lib/supabase/types.ts`. CI fails if the generated types are stale.
- **Auth:** email magic link, Google, and **LinkedIn (OIDC)**. LinkedIn lets reviewers verify their job identity. Custom SMTP goes through Resend. Profile rows are created by a trigger on `auth.users`.
- **Storage buckets:**
  - `logos` (public, SVG/PNG)
  - `screenshots` (public, AVIF/WebP)
  - `editorial-images` (public)
  - `review-evidence` (private; reviewers' proof of use, admin-only)

### 7.2 Schema (Postgres; snake_case; every table has `id uuid pk default gen_random_uuid()`, `created_at`, `updated_at` with trigger)

**Reference data**
- `markets` (`code` pk: 'US' | 'CA', `currency`: 'USD' | 'CAD', `locale`, `name`)
- `categories` (`slug` unique, `name`, `parent_id`, `group` enum: finance | people | operations | sales | industry, `icon` (Phosphor name), `short_description`, `seo_title`, `seo_description`, `sort`, `status`)
- `vendors` (`name`, `website`, `hq_city`, `hq_region`, `hq_country`, `founded_year`, `employee_range`, `ownership` (public/private/PE), `notes`)

**Products**
- `products`:
  - identity: `slug` unique, `vendor_id`, `name`, `tagline`, `logo_path`, `website_url`
  - fit: `best_for` (short, specific), `company_size_fit` int4range[] or enum[], `deployment` enum[] (cloud | desktop | hybrid), `platforms` enum[] (web | windows | mac | ios | android)
  - markets: `markets_available` text[] (`{'US','CA'}`), `french_available` bool (Québec relevance)
  - trial flags: `free_trial`, `free_version`, `demo_available`
  - pricing summary: `pricing_model` enum (per_user | flat | tiered | usage | quote)
  - publishing: `status` (draft | published | archived), `last_tested_at`, `last_verified_at`
- `product_categories` (`product_id`, `category_id`, `is_primary` bool, unique (product, category))
- `pricing_plans` (`product_id`, `market_code`, `name`, `amount` numeric(10,2) null if quote, `currency`, `unit` enum (user | account | employee | entity | transaction), `period` enum (month | year), `billed_annually_only` bool, `is_custom_quote` bool, `highlights` text[], `features` jsonb, `sort`, `verified_at`, `source_url`)
- `pricing_plan_history` (a snapshot row written on every price change; feeds the "price history" sparkline)
- `features` (`slug`, `name`, `category_id`, `description`) and `product_features` (`product_id`, `feature_id`, `support` enum: native | partial | addon | integration | none, `note`)
- `integrations` (`slug`, `name`, `logo_path`) and `product_integrations` (`type`: native | marketplace | api | zapier)
- `compliance` (`product_id`, `soc1`, `soc2`, `gaap`, `ifrs`, `asc606`, `irs_efile`, `cra_efile`, `pipeda_statement`, `data_residency_ca` bool, `notes`)

**Editorial**
- `authors` (`slug`, `name`, `title`, `bio`, `avatar_path`, `credentials` text[] (CPA, CPA-CA, CPP, SHRM-CP), `linkedin_url`, `expertise` text[], `is_active`). **Real people only.**
- `editorial_reviews`:
  - links: `product_id`
  - people: `author_id`, `editor_id`, `expert_reviewer_id` (e.g., a CPA fact-checker)
  - content: `body_mdx`, `verdict` (≤ 60 words), `pros` text[], `cons` text[], `who_should_use`, `who_should_skip`, `testing_notes` (internal), `testing_method` enum (hands_on | guided_demo | documentation)
  - publishing: `published_at`, `updated_at`, `version`
- `editorial_review_versions` (full snapshot on publish; backs the public "What's changed" log)
- `product_scores` (`product_id`, `criterion` enum (see §13), `score` 0–100, `rationale`, `methodology_version`). The overall score is computed by a SQL function.
- `awards` (`year`, `category_id`, `segment_slug`, `label` e.g. "Best for Multi-Entity Finance", `product_id`, `rationale_md`, `rank`)
- `comparisons` (`slug` unique "a-vs-b", `product_a_id`, `product_b_id`, `body_mdx`, `verdict_md`, `winners` jsonb {criterion: 'a' | 'b' | 'tie'})
- `guides` (`slug`, `type` enum: buyers_guide | how_to | best_list | glossary | migration | news_analysis, `title`, `dek`, `body_mdx`, `category_id`, `author_id`, `editor_id`, `market` 'US' | 'CA' | 'ALL', `published_at`, `updated_at`)
- `faqs` (`scope` enum: category | product | comparison | guide, `scope_id`, `question`, `answer_md`, `sort`)
- `redirects` (`from_path`, `to_path`, `status` 301 | 308)

**User-generated**
- `profiles` (`user_id` pk → auth.users, `display_name`, `job_title`, `company_size`, `industry`, `country`, `region` (state/province), `role` enum: user | editor | admin, `linkedin_verified` bool)
- `user_reviews`:
  - links: `product_id`, `user_id`
  - context: `role_in_purchase` (decision_maker | user | admin), `company_size`, `industry`, `country`, `region`, `usage_duration`
  - ratings: `ratings` jsonb {ease_of_use, value, support, functionality: 1–5}, `overall` 1–5, `likelihood_to_recommend` 0–10
  - text: `title`, `pros`, `cons`, `body`, `switched_from`
  - status: `verification` enum (unverified | work_email | linkedin | evidence), `moderation` enum (pending | approved | rejected), `incentive_disclosed` bool, `published_at`
- `review_helpful_votes` (`review_id`, `user_id`, unique)
- `saved_products` (`user_id`, `product_id`)

**Monetization and growth**
- `affiliate_programs` (`network` enum: impact | partnerstack | cj | awin | direct, `name`, `terms_url`, `cookie_days`, `payout_notes`, `restrictions` jsonb {brand_bidding, trademark_use, coupons}, `contact`)
- `affiliate_links` (`product_id`, `program_id`, `market_code`, `cta_kind` enum: visit_website | get_demo | get_pricing | free_trial, `tracking_url`, `subid_param` default 'subId1', `is_active`, `priority`, `starts_at`, `ends_at`)
- `outbound_clicks` (`id` (passed as sub-ID), `link_id`, `product_id`, `page_path`, `placement` enum (listing_card | hero | sticky_cta | award_block | leaderboard | compare_table | pricing_card | inline_mdx | alternatives), `market_code`, `geo_country`, `geo_region`, `device`, `referrer_host`, `utm` jsonb, `session_hash`, `ip_hash` (salted SHA-256; never store the raw IP))
- `conversions` (`click_id` → outbound_clicks.id, `network`, `action_id`, `event_type`, `amount`, `currency`, `status`, `occurred_at`, `raw` jsonb)
- `shortlist_submissions` (`answers` jsonb, `market_code`, `recommended_product_ids` uuid[], `email` null, `consent` jsonb)
- `newsletter_subscribers` (`email` unique, `market_code`, `consent_type` express | implied, `consent_text`, `consent_at`, `source_path`, `confirmed_at`, `unsubscribed_at`)
- `audit_log` (`actor_id`, `action`, `table_name`, `row_id`, `diff` jsonb)

**Indexes:** FKs, `slug`s, `(product_id, market_code)`, `published_at desc`, plus GIN indexes for full-text search and pg_trgm.

### 7.3 RLS (enable on every table, no exceptions)
- Public `select` only where `status = 'published'` (products, categories, guides, comparisons, editorial_reviews) or `moderation = 'approved'` (user_reviews).
- Users can `insert` their own reviews, votes and saved products, and `select` or `update` only their own pending reviews.
- A `security definer` function `is_staff()` checks `profiles.role in ('editor', 'admin')` and gates all admin writes.
- `outbound_clicks`, `conversions`, `audit_log` and `affiliate_links.tracking_url` are **server-only** (secret key). There are no public policies on them.

### 7.4 SQL functions and RPC
- `search_catalog(q text, market text, limit int)`: `websearch_to_tsquery` over products and categories with weighted tsvector, unioned with pg_trgm similarity for typos. Returns type, slug, name, logo and score.
- `product_rating_summary(product_id)`: average, count and 5→1 distribution, from approved reviews only.
- `product_overall_score(product_id)`: weighted average using the methodology weights (§13).
- `category_listing(category_slug, market, filters jsonb, sort text, page int)`: one round trip for the listing page.

### 7.5 Cron jobs (Vercel Cron → `/api/cron/*`, protected by `CRON_SECRET`)
- Nightly: sync conversions from the Impact API, matching them to clicks via `subId1`.
- Nightly: flag prices with `verified_at` older than 90 days, and reviews with `last_tested_at` older than 12 months (shown in the admin; nothing public changes).
- Weekly: check affiliate links (HEAD request, verify they resolve) and email the admin a digest.

---

## 8. Reference analysis (9 screenshots from softwareadvice.com)

Use these as **pattern references only**. Improve them; don't clone them.

### 8.1 Category page ("Best Human Resources Software", screenshots 1–5)

| # | What's there | Keep | Change or improve |
|---|---|---|---|
| 1 | **Dark top bar**: logo, white rectangular search ("Search for products or categories"), "Software Categories ▾", "Company ▾", "Join or Log in" outlined pill. **Second bar**: breadcrumb left, Trustpilot "Excellent" rating right. **Thin lavender disclosure strip** about referral fees. | The 3-tier header (dark bar → breadcrumb/trust bar → disclosure strip). It reads as institutional and trustworthy. | Dark bar becomes `#1D1D1F`. Strip becomes `#F3F7FF`. **No pills**: 8px radius. No Trustpilot badge unless you have real reviews there; show truthful trust signals instead. |
| 1 | **H1** "Best Human Resources Software of 2026", "Updated November 4, 2026", **3-person byline** with avatars: Written by (Content Analyst), Edited by (Team Lead), Reviewed by (Software Advisor). | Prominent freshness date and multi-person byline (strong E-E-A-T). | Byline links to real author pages with credentials (CPA, CPP). Add "Fact-checked by" for finance and payroll topics. |
| 1 | **Left sticky "On this page" TOC** with a purple left bar on the active item and **dashed dividers**. Main column on the right. | Sticky TOC, active left bar, dashed dividers (a nice editorial detail). | Active bar becomes `#0A65FC`, 3px. Add scrollspy and `aria-current`. Collapses to a top dropdown on mobile. |
| 1 | Intro paragraph with inline links. "Human Resources Software (1043 products)". **Filter chips**: Filters, Free Version, Small Business, 4.0 and up. **Sort by: Sponsored**. | Product count, quick-filter chips, sort control. | Chips: 6px radius, not pills. **Default sort is `{{SCORE_NAME}}`, never "Sponsored".** Add market-relevant filters (Available in Canada, French available, Company size, Deployment, Starting price). |
| 1–3 | **Product cards**: logo square, name, "FrontRunner 2026" badge, heart, stars + rating + (review count), **"Best for:" gray tag**. Tabs inside the card (Overview / Features / Pricing). Lavender **"Software Advice Summary"** box with Read more. **"What users love" (green ✓) / "To take in mind" (red –)** in two columns. A **right rail** split off by a vertical divider: "Starting $5.00 /month", purple **Learn More**, ✕ Free trial / ✕ Free demo, **Compare** checkbox. | The whole card anatomy. It's dense and scannable, and the right-rail CTA converts. | Price in **USD/CAD with a unit** (screenshot 2 shows £279/year and SGD5.00/month, which is wrong for this audience). "Best for" must be specific ("Multi-entity nonprofits", not "Enterprise businesses"). The green button carries vendor-aware copy ("Get a Demo"). Show the score bar next to the stars. Cards with missing data degrade gracefully (screenshot 2's Netchex and Bright cards drop sections, which is fine). |
| 3 | **Pagination** 1 2 3 4 5 … 43 ›. | Numbered pagination (good for SEO). | Rectangular page buttons, URL `?page=2`, rel prev/next. Canonical points to page 1 only for page 1. |
| 3 | **"Talk with us for a free 15-minute consultation"** widget: advisor photo "Meet Cameron… helped 1,534 companies", **STEP 1 OF 5**, "How many employees are in your company?" radio cards, Next. | Multi-step, low-friction wizard placed mid-listing. | Becomes the **Shortlist Wizard** ("Get your shortlist in 2 minutes"). **No fake advisor persona or invented "helped X companies" stat.** Results show instantly; email is optional and needs CASL-compliant consent. |
| 4 | **"FrontRunners 2026" leaderboard table**: Software (logo, name, ★ rating (count)), Average Score (gradient bar + "93/100" + chevron to expand) with a sub-label ("Best for Customer Satisfaction"), Pricing Info (Learn More button). "See more products ▾". | Leaderboard table with score bars and award sub-labels. | Our own program, **`{{AWARD_NAME}} {{EDITORIAL_YEAR}}`**. The chevron expands the sub-scores (§13). Score bar fill uses `#0A65FC`. On mobile, table rows turn into cards. |
| 5 | **Award block "Best for Customer Satisfaction"**: logo, name, rating, heart, Learn More, Compare. "Average score" bar. **Product screenshot** in a bordered frame. **Pros (green +) / Cons (red –)**. Pricing "Starting at $8.00 per month". **"Why we chose this"** and **"Who should use this"**. Accordions: Reviewers Perspective, Key Features, Screenshots. | The full block. It's excellent mid-funnel content. | Use real screenshots captured by the team. Add "Who should skip it". Accordions get dashed dividers and keyboard support. |

### 8.2 Product page ("Deel Review", screenshots 6–9)

| # | What's there | Keep | Change or improve |
|---|---|---|---|
| 6 | Breadcrumb (shows "Identity Management Software" for a payroll/HR product, an inconsistency). **Sub-nav tabs**: Overview / Reviews / Alternatives. Header: logo, "Deel Review", **price chip "From $5–$599/month · 6 plans"**, heart, "Visit Website". | Tabs, price-range chip, prominent CTA. | The breadcrumb always uses the **primary category**. Tabs: Overview · Pricing · User Reviews · Alternatives · Compare. |
| 6 | **Overview card** with a lavender header and "About Deel" plus Read More. A **floating side card**: logo, ★ 4.8 (4,330), "Starting at $5.00 per user per month", **Try for Free** (filled) and **View Pricing Plans** (outline). | The floating conversion card. | On xl screens it becomes a **sticky right rail**. On mobile it becomes a **sticky bottom CTA bar**. |
| 7 | **Sticky compact header** on scroll (logo + name + heart + Visit Website). **UI screenshot gallery**: big image, thumbnail strip, arrows, CTA below. | Sticky mini-header, gallery. | Rectangular thumbnail indicators, a lightbox, and captions explaining each screen. |
| 7–8 | **"Popular Alternatives" carousel**: "Main Product" tag plus "Alternative Product" cards, each with a **Ratings Breakdown** (Ease of use, Value for money, Customer support, Functionality) and Pricing. Learn More. Dot pagination. | Side-by-side ratings breakdown. | Bars instead of rows of stars (faster to compare). Rectangular indicators, not dots. A "Compare all 3" button. |
| 8 | **Pros and Cons**: "We analyzed 4,330 verified reviews…". "Select to learn more" **topic chips with green ＋ / red − markers** (Ease of Use, Customer Support, Payment Management, Card Options, Bank Transfers…). The selected chip opens a detail panel. | Topic-chip sentiment explorer. It's distinctive and useful. | Built from *our* real reviews and editorial testing. State the sample size honestly. Until there are ≥ 10 approved reviews, label it "Based on our testing". |
| 9 | **Pricing and Plans**: summary sentence. **Plan cards carousel** (Deel HRIS $5.00 per user per month, Try for Free, "plan includes" checklist, Show all features +). **"How does Deel pricing compare to alternatives?"** table: Product, Starting price, Free trial, Free version, Value for Money. | Plan cards and the comparison table. | Add a **USD/CAD toggle**, a "Price verified {date}" note with its source, a **cost calculator** (team size → monthly/annual cost chart), and a **price-history sparkline**. |
| all | Chat bubble bottom right; cookie-settings icon bottom left. | Cookie-preferences launcher. | No AI chatbot bubble. Optionally add a rectangular "Need help choosing?" tab that opens the Shortlist Wizard. |

---

## 9. Design system

### 9.1 Principles
1. **Data first, decoration last.** Scores, prices and fit come before adjectives.
2. **Calm density.** Dense information, generous whitespace, a strict grid, one accent at a time.
3. **Honest hierarchy.** The most useful thing is the most visible. Ads never look like editorial.
4. **Engineered, not decorated.** Crisp 1px borders, precise alignment, restrained shadows, purposeful motion.
5. **Consistent forever.** Every value comes from a token. No magic numbers.

### 9.2 Color tokens

**Brand colors (given):** Green `#5DE372` · Blue `#0A65FC` · Ink `#1D1D1F` · Surface tint `#F3F7FF`.

| Token | Hex | Use |
|---|---|---|
| `green-50` | `#EEFCF1` | award badge background, success background |
| `green-100` | `#D6F8DD` | hover tint |
| `green-200` | `#AEF0BC` | — |
| `green-300` | `#86E996` | primary button gradient top |
| **`green-400`** | **`#5DE372`** | **primary CTA fill (brand)** |
| `green-500` | `#3FCF56` | primary CTA border, pressed state |
| `green-600` | `#2BAF43` | icons on white (large only) |
| `green-700` | `#1E7A31` | **green text on white** (meets AA) and "pro" icons |
| `green-800` | `#1C6B2C` | — |
| `blue-50` | `#EEF4FF` | selected chip and row background |
| `blue-100` | `#D9E7FF` | focus halo, highlight |
| `blue-200` | `#B3CFFF` | score bar gradient start |
| `blue-300` | `#7FAEFE` | chart secondary |
| `blue-400` | `#4387FD` | hover on dark |
| **`blue-500`** | **`#0A65FC`** | **links, active states, TOC bar, tabs, focus ring, score fill, secondary CTA (brand)** |
| `blue-600` | `#0852D0` | link hover, blue button hover |
| `blue-700` | `#0742A6` | pressed |
| `blue-900` | `#042559` | dark accents |
| **`ink-900`** | **`#1D1D1F`** | **text, header and footer background, text on green buttons (brand)** |
| `ink-800` | `#2C2C30` | header hover background |
| `ink-700` | `#3F3F45` | strong secondary text |
| `ink-600` | `#55555C` | body secondary, captions |
| `ink-500` | `#6E6E76` | meta text (smallest size allowed: 13px) |
| `ink-400` | `#8E8E96` | disabled, placeholder (never body text) |
| `ink-300` | `#B9BCC6` | dashed dividers on white |
| `border-strong` | `#D5DCE8` | inputs, chips, secondary buttons |
| `border` | `#E3E8F2` | cards, tables, dividers |
| **`surface-subtle`** | **`#F3F7FF`** | **disclosure strip, summary boxes, table headers, alternating sections (brand)** |
| `surface-tint` | `#E8F0FF` | hover on subtle surfaces |
| `surface` | `#FFFFFF` | page and card background |
| `star` *(functional)* | `#F5A524` | rating stars only |
| `danger` *(functional)* | `#C83232` | cons markers, errors, destructive actions |

**Contrast rules (verified):**
- `#1D1D1F` on `#5DE372` = 10.2:1 ✅
- **White on `#5DE372` fails (1.65:1), so never put white text on green.**
- `#0A65FC` on white = 4.9:1 ✅ (links and body text OK)
- White on `#0A65FC` = 4.9:1 ✅
- `#1E7A31` on white = 5.4:1 ✅

**Usage ratio per screen:** ~70% white/`#F3F7FF`, ~20% ink, ~8% blue, ≤ 2% green. Green is reserved for **the** primary action in each view, plus award badges and "pro" markers. Its scarcity is what makes it pop.

### 9.3 Typography (only these three families)

| Family | Role | Why |
|---|---|---|
| **Outfit** (variable) | Display and headings (H1–H3), big numbers (scores, prices, stats) | Geometric and confident; reads "modern company" |
| **Work Sans** (variable) | UI: nav, buttons, labels, chips, tabs, tables, forms, H4–H6 | Very legible at small sizes; neutral and professional |
| **Nunito Sans** (variable) | Long-form body: reviews, guides, summaries, FAQs | Warm and readable over 3,000+ word articles |

Load with `next/font/google` (self-hosted at build, no runtime requests to Google):
```ts
// app/fonts.ts
import { Outfit, Work_Sans, Nunito_Sans } from 'next/font/google';
export const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap', preload: true, fallback: [], adjustFontFallback: false });
export const workSans = Work_Sans({ subsets: ['latin'], variable: '--font-work-sans', display: 'swap', preload: true, fallback: [], adjustFontFallback: false });
export const nunitoSans = Nunito_Sans({ subsets: ['latin'], variable: '--font-nunito-sans', display: 'swap', preload: true, fallback: [], adjustFontFallback: false });
```
> Per the brand rule, no fallback families are declared. The fonts are self-hosted and preloaded, so the swap is near-instant. If CLS ever goes above 0.05 in field data, write that in `/docs/decisions.md` before changing anything.

**Type scale** (desktop → mobile; line-height in px; letter-spacing):

| Token | Font / weight | Desktop | Mobile | Tracking |
|---|---|---|---|---|
| `display` | Outfit 700 | 60/64 | 40/44 | -0.025em |
| `h1` | Outfit 700 | 44/52 | 32/38 | -0.02em |
| `h2` | Outfit 600 | 32/40 | 26/32 | -0.015em |
| `h3` | Outfit 600 | 24/32 | 21/28 | -0.01em |
| `h4` | Work Sans 600 | 19/26 | 18/24 | -0.005em |
| `lede` | Nunito Sans 400 | 20/32 | 18/29 | 0 |
| `body` | Nunito Sans 400 | 17/28 | 17/28 | 0 |
| `ui` | Work Sans 500 | 15/22 | 15/22 | 0 |
| `ui-sm` | Work Sans 500 | 14/20 | 14/20 | 0 |
| `caption` | Work Sans 400 | 13/18 | 13/18 | 0 |
| `overline` | Work Sans 600 uppercase | 12/16 | 12/16 | 0.08em |
| `metric-xl` | Outfit 700 | 48/52 | 36/40 | -0.02em |
| `metric` | Outfit 600 | 20/24 | 20/24 | -0.01em |

- Article measure is 68–72ch.
- Tables, prices and scores use `font-variant-numeric: tabular-nums`.
- **Title Case** for H1/H2 page and section titles; **sentence case** for H3 and below, all UI labels, buttons and chips.

### 9.4 Layout and spacing
- 4px base. Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128.
- **Container:** max 1240px content width. Side padding 16px (mobile), 24px (md), 32px (xl).
- **Breakpoints:** sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1440.
- **Editorial grid:**
  - lg: `TOC 232px | gap 48 | main ≤ 760px`
  - xl, product pages: `TOC 220 | main 720 | rail 300` (sticky CTA rail)
- **Section rhythm:** 64px between sections (mobile 48), 96px between major page zones. Alternate white and `#F3F7FF` full-bleed bands on the home page and hubs.

### 9.5 Radius, borders, elevation
- **Radius:** `xs 4` (bars, tags) · `sm 6` (chips, badges, inputs inside tables) · `md 8` (**buttons, inputs, icon buttons, header search**) · `lg 12` (cards, panels, menus) · `xl 16` (hero media, large modals). **No 9999px radii** (see §3.1).
- **Borders:** 1px `border` on cards and tables, 1px `border-strong` on inputs and secondary buttons. Dashed 1px `ink-300` for TOC and accordion dividers (from the reference).
- **Shadows** (ink- and blue-tinted, subtle):
  - `xs` `0 1px 2px rgba(29,29,31,.06)`
  - `sm` `0 1px 2px rgba(29,29,31,.06), 0 2px 8px rgba(10,101,252,.06)`
  - `md` `0 6px 16px -4px rgba(29,29,31,.10), 0 2px 4px rgba(29,29,31,.04)`
  - `lg` `0 18px 40px -12px rgba(29,29,31,.18)`
  - Cards are flat at rest and get `sm` on hover. Menus and popovers use `lg`.

### 9.6 Buttons and CTAs (premium, not pill)

**Sizes:** `sm` 32px tall / 12px padding x / 14px text · `md` 40 / 16 / 15 · `lg` 48 / 20 / 16 · `xl` 56 / 24 / 17 (hero only). Work Sans 600, radius 8px, icon gap 8px, min-width 120 for text buttons.

**Variants**

| Variant | Look | When |
|---|---|---|
| **Primary (green)** | Background `linear-gradient(180deg,#6FE883 0%,#5DE372 100%)`, text `#1D1D1F`, border 1px `#3FCF56` | The single most important action: "Visit Website", "Get a Demo", "Get my shortlist" |
| **Blue** | Background `#0A65FC`, text white, border 1px `#0852D0` | Product-internal actions: "Compare now", "Apply filters", "Submit review" |
| **Secondary** | Background white, text `#1D1D1F`, border 1px `#D5DCE8` | "View pricing plans", "Read full review" |
| **Ghost (on dark)** | Transparent, white text, border 1px `rgba(255,255,255,.24)` | Header "Sign in" |
| **Link** | `#0A65FC` text, underline on hover (2px offset, animated `background-size` underline) | Inline and tertiary |

**Premium interaction details (primary and blue):**
```css
.btn-primary {
  position: relative; isolation: isolate; overflow: hidden;
  border-radius: 8px;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.45),      /* top highlight: "machined" edge */
    0 1px 2px rgba(29,29,31,.10),
    0 8px 20px -8px rgba(43,175,67,.55);       /* soft green under-glow */
  transition: transform .16s cubic-bezier(.2,.8,.2,1), box-shadow .2s, filter .2s;
}
.btn-primary:hover { transform: translateY(-1px); filter: saturate(1.06);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.5), 0 2px 4px rgba(29,29,31,.10), 0 14px 28px -10px rgba(43,175,67,.6); }
.btn-primary:hover .btn-icon-trailing { transform: translateX(3px); }   /* arrow nudges */
.btn-primary:active { transform: translateY(0); box-shadow: inset 0 2px 4px rgba(29,29,31,.14); }
.btn-primary:focus-visible { outline: 2px solid #0A65FC; outline-offset: 2px; }
/* Sheen sweep: hover, fine pointer, motion allowed only */
@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) {
  .btn-primary::after { content:""; position:absolute; inset:0; z-index:-1;
    background: linear-gradient(105deg, transparent 35%, rgba(255,255,255,.45) 50%, transparent 65%);
    transform: translateX(-120%); transition: transform .7s cubic-bezier(.2,.8,.2,1); }
  .btn-primary:hover::after { transform: translateX(120%); }
}
```

**Affiliate CTA anatomy:**
- Label + trailing `ArrowUpRight` icon, plus `<span class="sr-only">(opens {{Vendor}} website in a new tab)</span>`.
- Under the button, a 12px caption: "On Sage's website", plus a lock icon if the vendor site is secure.
- `rel="sponsored noopener"` and `target="_blank"`.

**Loading state:** spinner replaces the trailing icon, width stays fixed, `aria-busy`.
**Disabled state:** 45% opacity, no shadow, `cursor: not-allowed`.

**Copy rules:** verb-first and specific. Allowed: "Get a Demo", "See Sage Intacct Pricing", "Visit Website", "Compare 3 Products". Banned: "Learn More" as the main CTA, "Click Here", "Unlock", "Supercharge".

### 9.7 Iconography
- **Library:** Phosphor Icons, **Regular** weight (Light allowed at ≥ 32px). Color is `currentColor`.
- **Sizes:** 16 (inline), 20 (UI), 24 (feature lists), 32–40 (category tiles).
- **No background containers:** no colored circles or squares behind icons. Icons sit directly on the surface, aligned to the text baseline grid.
- **Literal and relatable:** pick the icon a finance or HR person would draw themselves.
- **Banned** (lint-enforced): `Sparkle`, `Lightning`, `LightningA`, `Rocket`, `RocketLaunch`, `MagicWand`, `Robot`, `Brain`, `Atom`, `Fire`, `Crown`, `Diamond`, `Confetti`, `Star` (decorative use; the rating component uses its own SVG), `ShootingStar`, `Lightbulb` (overused), and any emoji in the UI.

**Category icon map:**

| Category | Icon |
|---|---|
| Accounting | `Calculator` |
| ERP | `Buildings` |
| AP automation | `Invoice` |
| Expense management | `Receipt` |
| Payroll | `Money` |
| HR/HRIS | `UsersThree` |
| Recruiting | `IdentificationCard` |
| Time tracking | `Clock` |
| PEO/EOR | `Handshake` |
| Inventory | `Package` |
| Manufacturing | `Factory` |
| Construction | `HardHat` |
| Field service | `Wrench` |
| Project management | `Kanban` |
| Procurement | `ShoppingCart` |
| CRM | `AddressBook` |
| POS | `Storefront` |
| Help desk | `Headset` |
| Email marketing | `EnvelopeSimple` |
| Tax | `Scales` |
| Billing | `CreditCard` |
| FP&A | `ChartLineUp` |
| Nonprofit | `HandHeart` |
| Real estate | `HouseLine` |
| Accounting firms | `Briefcase` |

**UI icon map:**

| Meaning | Icon |
|---|---|
| Pros | `PlusCircle` in `green-700` |
| Cons | `MinusCircle` in `danger` |
| Yes / no | `Check` / `X` |
| Award | `ShieldCheck` |
| Verified | `SealCheck` |
| Save | `Heart` (outline → fill) |
| Compare | `Columns` |
| Methodology | `ClipboardText` |
| Canada | `MapPin` + text "Canada" (no flag emoji) |
| Price | `Tag` |
| Security | `LockKey` |
| Integrations | `PlugsConnected` |
| Support | `Lifebuoy` |
| Implementation | `CalendarCheck` |

### 9.8 Imagery
Follow `02_IMAGE_PROMPTS.md`. Three families: (A) documentary photography of real North American workplaces, (B) flat spot illustrations on transparent backgrounds, (C) UI-proof composites built in code.

**Never AI-generate any of these:**
- product screenshots
- vendor logos
- author headshots
- customer photos tied to quotes

### 9.9 Motion
- Durations: 120 (micro), 200 (UI), 320 (panels). Easing `cubic-bezier(.2,.8,.2,1)`.
- What moves:
  - Score bars fill 0 → value when in view (once).
  - Stats count up (once).
  - Cards lift 1px on hover.
  - Compare tray slides up.
  - Mega-menu fades and drops 4px.
  - Tabs move an underline indicator.
- **No** parallax, autoplaying carousels, bouncing, or scroll-jacking. Honor `prefers-reduced-motion: reduce` by turning off all non-essential motion.

### 9.10 Data visualization (ratings, stats, charts)

**Chart palette:**
- Series 1 `#0A65FC`, series 2 `#5DE372`, series 3 `#1D1D1F`, series 4 `#7FAEFE`, series 5 `#1E7A31`
- Gridlines `#E3E8F2`, axis text Work Sans 12px `ink-600`, tooltips white with a `lg` shadow and 8px radius

**Rules:**
- No pie, donut, radar or 3D charts. Use bars, dot plots, lines and scatter.
- Label values directly where you can.
- Every chart needs a visible title, a one-line takeaway, a source/date note, and an accessible data-table fallback (`<details>` "View data").

**Components:**
1. **ScoreBar**: 8px track `border`, fill gradient `blue-200 → blue-500`, value "93/100" (Outfit 600). The chevron expands the sub-scores.
2. **RatingStars**: partial-fill SVG stars in `star`, "4.6" plus "(128 reviews)" link. `aria-label="Rated 4.6 out of 5 based on 128 reviews"`.
3. **RatingDistribution**: horizontal bars 5★ → 1★ with counts and percentages.
4. **CriteriaBars**: ease of use, value, support, functionality, implementation, as grouped bars when comparing 2–4 products.
5. **ValueMap** (category page): scatter, x = starting price per user (log scale), y = `{{SCORE_NAME}}`, points are logos with labels and quadrant captions ("High score, low cost").
6. **CostCalculator**: slider for team size (1–500) plus module toggles → line chart of monthly cost for 2–4 products in USD/CAD. Caption: "Estimate. Verify with vendor."
7. **PriceHistory sparkline**: from `pricing_plan_history`, with a "Price changed on {date}" note.
8. **StatTiles**: big number (Outfit 700), label, and source. **Only real, DB-computed numbers.** Examples: products tracked, categories, approved user reviews, prices verified in the last 90 days.
9. **TopicSentimentChips**: chips with green ＋ / red − markers; the selected chip shows its detail panel (from reference 8).

### 9.11 Tailwind v4 theme (put this in `app/globals.css`)
```css
@import "tailwindcss";

@theme {
  --font-display: var(--font-outfit);
  --font-ui: var(--font-work-sans);
  --font-body: var(--font-nunito-sans);
  --font-sans: var(--font-work-sans);

  --color-green-50:#EEFCF1; --color-green-100:#D6F8DD; --color-green-200:#AEF0BC; --color-green-300:#86E996;
  --color-green-400:#5DE372; --color-green-500:#3FCF56; --color-green-600:#2BAF43; --color-green-700:#1E7A31; --color-green-800:#1C6B2C;
  --color-blue-50:#EEF4FF; --color-blue-100:#D9E7FF; --color-blue-200:#B3CFFF; --color-blue-300:#7FAEFE; --color-blue-400:#4387FD;
  --color-blue-500:#0A65FC; --color-blue-600:#0852D0; --color-blue-700:#0742A6; --color-blue-900:#042559;
  --color-ink-900:#1D1D1F; --color-ink-800:#2C2C30; --color-ink-700:#3F3F45; --color-ink-600:#55555C;
  --color-ink-500:#6E6E76; --color-ink-400:#8E8E96; --color-ink-300:#B9BCC6;
  --color-border:#E3E8F2; --color-border-strong:#D5DCE8;
  --color-surface:#FFFFFF; --color-surface-subtle:#F3F7FF; --color-surface-tint:#E8F0FF;
  --color-star:#F5A524; --color-danger:#C83232;

  --radius-xs:4px; --radius-sm:6px; --radius-md:8px; --radius-lg:12px; --radius-xl:16px;

  --shadow-xs:0 1px 2px rgba(29,29,31,.06);
  --shadow-sm:0 1px 2px rgba(29,29,31,.06),0 2px 8px rgba(10,101,252,.06);
  --shadow-md:0 6px 16px -4px rgba(29,29,31,.10),0 2px 4px rgba(29,29,31,.04);
  --shadow-lg:0 18px 40px -12px rgba(29,29,31,.18);

  --ease-brand:cubic-bezier(.2,.8,.2,1);
}

@layer base {
  html { color: var(--color-ink-900); background: var(--color-surface); }
  body { font-family: var(--font-ui); -webkit-font-smoothing: antialiased; text-rendering: optimizeLegibility; }
  h1,h2,h3 { font-family: var(--font-display); }
  .prose-review { font-family: var(--font-body); }
  :focus-visible { outline: 2px solid var(--color-blue-500); outline-offset: 2px; }
}
```
Add a `/styleguide` route (staff-only, `noindex`) that renders every token and component state.

---

## 10. Global UI

### 10.1 Header (full-bleed, square edges, never pill)
```
┌─────────────────────────────────────────────────────────────────────────────────────┐ #1D1D1F, 64px
│ [■ {{BRAND}}]  [ (Q) Search software or categories       ⌘K ]  Categories▾  Compare  │
│                                                         Guides▾  Pricing  [Sign in] [Get my shortlist]│
└─────────────────────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────────────────────┐ white, 44px, border-bottom
│ Home / Accounting Software                 Independent reviews · How we make money ⓘ · US (USD) ▾ │
└─────────────────────────────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────────────────────────────┐ #F3F7FF, 36px, 12–13px text
│ We may earn a commission when you visit a vendor through our links. This never changes our rankings. Learn how we make money. │
└─────────────────────────────────────────────────────────────────────────────────────┘
```
- **Logo:** "the Verdict V". Mark: two flat-cut planes on a 48-unit grid form a check (the verdict); the short arm is `#5DE372`, the long arm `#0A65FC`, and the keystone where they overlap is `#1D1D1F`, so the mark also reads as stacked layers (the stack). On dark backgrounds the long arm is white and the keystone blue. Wordmark: "StackVerdict" in Outfit 600, tracking −0.035em, one colour only (ink on light, white on dark). App icon: the mark on an ink tile with 11-unit corner radius. Source: `components/brand/logo.tsx` and `app/icon.svg`.
- **Header:** a dark utility bar (trust line, company links, market switcher) above a white 72px sticky main bar with the logo, primary nav (Software mega menu, Compare, Guides, Canada; no vendor-specific nav item, Sage is featured inside the Software menu and on the site, not as its own header link) with a blue active underline, search and the primary CTA. No backdrop blur on the sticky bar (it would trap the fixed mobile menu and search dialog).
- **Search:** 360–440px wide, white, 40px tall, radius 8px, `MagnifyingGlass` icon. On focus it opens a **command palette** (shadcn `Command`) with grouped results (Software, Categories, Guides, Comparisons) from `search_catalog`. Keyboard: `/` and `⌘K`.
- **Mega menu** (Radix NavigationMenu): full-width white panel under the header with a `lg` shadow.
  - Five group columns (Finance & Accounting · People · Operations · Sales & Customers · Industries). Each item is an icon + name + one-line description.
  - A right column with a featured guide card and a "Browse all categories →" link.
  - Opens on hover-intent (150ms) and on click. Fully keyboard operable. Escape closes it.
- **Sticky behavior:** the dark bar stays sticky. The breadcrumb bar and the disclosure strip scroll away (but the disclosure must appear on page load above any affiliate link).
- **Mobile (<1024):** 56px bar with logo, search icon and menu icon. The menu opens a full-height drawer with accordion groups and a pinned primary CTA at the bottom. Search opens a full-screen palette.

### 10.2 Footer (dark `#1D1D1F`)
- Five columns:
  - Categories (top 10)
  - Popular comparisons
  - Guides
  - Company (About, Methodology, Editorial policy, How we make money, Careers, Contact, For vendors)
  - Legal (Privacy, Terms, Cookies, Do Not Sell or Share My Personal Information, Accessibility)
- Newsletter block (CASL-compliant, §17), market switcher, social links (LinkedIn, YouTube, X).
- Bottom row: "© {{YEAR}} {{LEGAL_ENTITY}} · {{MAILING_ADDRESS}}", a short repeat of the disclosure, and a "Cookie preferences" link.

### 10.3 Persistent elements
- **Compare tray:** fixed bottom bar, white, `lg` shadow, radius 12px on top corners only. Holds up to 4 logos with remove ✕ buttons, a "Compare 3 products" blue button, and "Clear". State lives in URL/localStorage via nuqs.
- **Mobile sticky CTA** on product pages: product name, score, and the green CTA.
- **Cookie consent:** a bottom-left card (not a full-width wall). "Accept all", "Reject non-essential" and "Customize" are **equally prominent**. A small "Cookie preferences" launcher stays in the corner (from reference). Behavior depends on geo (§17).
- **Toasts** (sonner): bottom-center on mobile, bottom-right on desktop.

---

## 11. Component library (build all of these in `/styleguide` first)

| Component | Key spec and states |
|---|---|
| `Button` | variants, sizes and states from §9.6; `asChild` for links |
| `IconButton` | 40×40, radius 8, tooltip, `aria-label` required |
| `Chip` / `FilterChip` | 32px, radius 6, border `border-strong`. Selected state: `blue-50` background, `blue-500` border and text, check icon. Removable variant. |
| `Badge` | `AwardBadge` (ShieldCheck + "{{AWARD_NAME}} {{YEAR}}", `green-50`/`green-700`), `SponsoredBadge` (ink-100), `VerifiedBadge`, `MarketBadge` ("Available in Canada") |
| `Tabs` | underline indicator in `blue-500`, 2px, animated. Keyboard arrows. Scrollable on mobile. |
| `Accordion` | dashed dividers, `CaretDown` rotates, `blue-500` heading text on hover |
| `Breadcrumbs` | "/" separators, JSON-LD BreadcrumbList |
| `AuthorByline` | up to 3 people (Written / Edited / Fact-checked) with 28px avatars, title, credentials, link to author page, "Updated {date}" |
| `TableOfContents` | sticky (top 88px), scrollspy, 3px `blue-500` active bar, dashed separators. On mobile: "On this page ▾" dropdown. |
| `DisclosureStrip` / `InlineDisclosure` | strip from §10.1; inline variant (13px, `ink-600`) placed directly above affiliate tables |
| `ProductCard` | anatomy below |
| `ProductRow` | compact list row for "Top picks at a glance" |
| `LeaderboardTable` | expandable rows (sub-scores). Becomes cards under 768px. |
| `AwardBlock` | per reference 5, plus "Who should skip it" |
| `ScoreBar`, `RatingStars`, `RatingDistribution`, `CriteriaBars`, `ValueMap`, `CostCalculator`, `PriceHistory`, `StatTile`, `TopicSentimentChips` | see §9.10 |
| `ProsCons` | two columns, `PlusCircle` / `MinusCircle`, max 5 each |
| `SummaryBox` | "Our take": `surface-subtle` background, radius 12, `ClipboardText` icon, 3–4 lines with "Read full review" |
| `PlanCard` | name, price (market-aware), unit, "Billed annually" note, highlights checklist, CTA, "Show all features +" |
| `PricingCompareTable` | Product · Starting price · Free trial · Free version · Value score · CTA |
| `FeatureMatrix` | features × products. Values: Native ✓, Partial ◐ (text label too), Add-on, Integration, —. Sticky first column. |
| `IntegrationsGrid` | logo tiles in grayscale that turn color on hover, plus a filter |
| `ScreenshotGallery` | main image (16:10), thumbnails, lightbox (Radix Dialog), captions |
| `AlternativesCarousel` | Embla, 3 visible on desktop, rectangular indicators, "Compare all" |
| `UserReviewCard` | reviewer role, company size, industry, region (state/province), verification badge, sub-ratings, pros/cons, date, "Helpful (12)". No full names unless the reviewer opts in. |
| `ReviewFilters` | company size, industry, rating, country, verified only |
| `ShortlistWizard` | 5 steps (below), progress "STEP 2 OF 5" overline, large rectangular radio cards, Back/Next |
| `FAQ` | accordion plus FAQPage JSON-LD |
| `ComparisonsGrid` | "Sage Intacct vs NetSuite" cards: two logos, scores, "Compare →" |
| `NewsletterSignup` | email, express-consent checkbox (unchecked), Turnstile, success state |
| `MarketSwitcher`, `CanadaBanner` | §6.2 |
| `EmptyState` | spot illustration (from image library), title, one action |
| `Skeleton` | shimmer-free (static `surface-subtle` blocks) |

**ProductCard anatomy (from reference, improved):**
```
┌─────────────────────────────────────────────────────────────┬───────────────────────┐
│ [logo 56]  Sage Intacct   [ShieldCheck Top Pick 2027]  [♡] │ Starting at            │
│ ★★★★½ 4.6 (128)   ▓▓▓▓▓▓▓▓▓░ 91/100                         │ Custom quote           │
│ Best for: Multi-entity finance teams (50–1,000 employees)   │ [ Get a Demo ↗ ] green │
│ ─ Overview | Features | Pricing ─────────────────────────── │ On Sage's website      │
│ ┌ Our take ──────────────────────────────────────────────┐  │ ✓ Demo available       │
│ │ Two to three sentences of specific editorial verdict…  │  │ ✕ Free version         │
│ └──────────────────────────────── Read full review → ────┘  │ ✓ Available in Canada  │
│ What users like            │ Watch out for                  │                        │
│ ＋ Fast multi-entity close  │ − Quote-only pricing           │ ☐ Compare              │
└─────────────────────────────────────────────────────────────┴───────────────────────┘
```
- The card is 1px `border` with radius 12px. The right rail sits behind a 1px vertical divider. On mobile the rail moves under the content and the CTA becomes full width.
- Tabs inside the card switch content in place (no navigation). The Features tab shows the top 6 features as a checklist. The Pricing tab shows up to 3 plans.

---

## 12. Pages (A–Z)

### 12.1 Sitemap and URL rules
- Lowercase and hyphenated, no trailing slash, no dates in URLs (freshness lives in the content and in `dateModified`).
- `/` home
- `/categories`, plus `/{category}` (e.g. `/accounting-software`), plus `/{category}/{segment}` (`/accounting-software/construction`, `/accounting-software/small-business`, `/accounting-software/nonprofit`)
- `/reviews/{product}` with `/pricing`, `/user-reviews`, `/alternatives`
- `/compare/{a}-vs-{b}` (alphabetical canonical; the reverse order 308-redirects), `/compare?p=a,b,c` (`noindex`)
- `/guides/{slug}`, `/best/{slug}` (curated lists that cross categories)
- `/ca/{category}`, `/ca/guides/{slug}` (Canada-specific)
- `/shortlist`, `/write-a-review/{product}`, `/authors/{slug}`
- Trust pages: `/methodology`, `/how-we-make-money`, `/editorial-policy`, `/about`, `/contact`, `/for-vendors`
- Legal pages: `/privacy`, `/terms`, `/cookies`, `/do-not-sell-or-share`, `/accessibility`
- `/go/{product}?p={placement}` (affiliate redirect; `noindex`, disallowed in robots)

### 12.2 Home
1. **Hero** (white, 2 columns):
   - Overline "INDEPENDENT SOFTWARE REVIEWS FOR US & CANADIAN BUSINESSES"
   - H1 (`display`): **"Choose business software with evidence, not guesswork."**
   - Lede: one sentence on testing and methodology.
   - Big search (56px) with quick links: Accounting · Payroll · HR · ERP · Construction · Expense management
   - Primary CTA "Get my shortlist", secondary "How we test"
   - Right side: a photo from image library H-01 with **2 floating UI-proof cards built in code** (a mini ScoreBar card and a mini price card).
2. **Trust row:** four literal statements with icons: "Rankings never for sale", "Prices verified every 90 days", "Reviewed by CPAs & payroll pros" (only if true), "US & Canada coverage". Plus a link to the methodology.
3. **Popular categories:** a grid of 12 tiles (icon with no background, name, "{n} products" (real count), and a "Top pick: X" line). Ends with "Browse all categories →".
4. **This month's top picks:** a tabbed row (Accounting · Payroll · HR · ERP) showing 3 `ProductRow`s each with score and CTA.
5. **How we test:** 3 steps with spot illustrations (S-05…S-07): Hands-on testing → Pricing verification → Expert fact-check. Link to the methodology.
6. **Stats band** (`surface-subtle`): 4 real DB-computed StatTiles.
7. **Latest reviews and comparisons:** 6 cards (featured image, type label, title, author, date).
8. **Canada section:** "Running a business in Canada?" with GST/HST, payroll and CAD pricing callouts and links to `/ca/*` hubs.
9. **Shortlist wizard teaser** (inline step 1).
10. **Newsletter**, then the footer.

### 12.3 Category page: "Best {Category} Software of {{EDITORIAL_YEAR}}" (core money and SEO page)
Order (TOC items in brackets):
1. Breadcrumb, disclosure, **H1**, "Updated {date}", **AuthorByline** (3 people), a one-line "How we evaluated: {n} products tested, {n} hours, methodology v{x}" (real numbers only).
2. **Intro** (≤ 90 words) with "jump to" links.
3. **[Top picks]**: "At a glance" list of 5–7 `ProductRow`s: **Best overall**, **Best for small business**, **Best for mid-sized**, **Best for {vertical}**, **Best value**, **Best for Canadian businesses** (each with score, price and green CTA). This gets an early click from buyers ready to act.
4. **[All software]**: count, `FilterChip`s (Free trial, Free version, Company size, Deployment, Available in Canada, French available, Starting price, Rating 4.0+), Sort (`{{SCORE_NAME}}` default · Highest user rating · Most reviewed · Lowest starting price · A–Z), a list of `ProductCard`s (10 per page), numbered pagination. Filters live in the URL (nuqs). Filtered views get `noindex` unless they're a curated segment page.
5. **ShortlistWizard** inline after the 4th card.
6. **[{{AWARD_NAME}} leaderboard]**: `LeaderboardTable` (top 10, expandable sub-scores, award sub-labels), "See more products".
7. **[Value map]**: `ValueMap` scatter plus takeaway.
8. **[Award blocks]**: one `AwardBlock` per award ("Best for Multi-Entity Finance", …).
9. **[Pricing]**: `PricingCompareTable` (market-aware) plus a short "how pricing works in this category" (per-user vs. per-entity vs. quote).
10. **[Buyer's guide]** (long-form MDX, 1,500–3,000 words):
    - What it is
    - Must-have vs. nice-to-have features
    - Pricing models and hidden costs (implementation, add-ons, payment fees)
    - **US considerations** (1099/W-2, sales tax nexus, GAAP/ASC 606, SOC reports)
    - **Canadian considerations** (GST/HST/PST/QST, CRA filing, provincial payroll rules, French-language support, CAD billing)
    - Implementation timeline
    - Migration
    - 10 questions to ask vendors
    - Red flags
11. **[FAQ]** (6–10 real questions from search data).
12. **[Popular comparisons]**: `ComparisonsGrid`.
13. Related categories, methodology note, newsletter.

### 12.4 Product review: "{Product} Review {{EDITORIAL_YEAR}}: Pricing, Pros & Cons"
Layout on xl: `TOC | main | sticky CTA rail`. Sub-nav tabs: **Overview · Pricing · User Reviews · Alternatives · Compare**.

1. **Hero:**
   - logo (72px), H1, vendor line ("by Sage · Founded 1999 · HQ Atlanta, GA")
   - `PriceChip` ("From $X–$Y/user/month · N plans" or "Custom quote")
   - RatingStars, ScoreBar, AwardBadges, Save
   - Primary green CTA (vendor-aware label) + secondary "See pricing"
   - AuthorByline, "Last tested {date} · Testing method: Hands-on"
2. **Verdict in 30 seconds:** `SummaryBox`. Verdict (≤ 60 words), Best for, Skip it if, Bottom line price.
3. **Score breakdown:** CriteriaBars for all sub-scores, each with a one-line rationale.
4. **Who it's for / who should skip it:** two columns with company size, industries and markets.
5. **Hands-on walkthrough:** `ScreenshotGallery` (8+ real screenshots with captions) and narrative.
6. **Key features deep dive:** H3 per feature group, with how it actually works and limits found.
7. **Pricing & plans** (summary; full detail on `/pricing`): `PlanCard`s (US/CA), CostCalculator, hidden costs, "Price verified {date}".
8. **Pros & cons:** `ProsCons` + `TopicSentimentChips`.
9. **Implementation & migration:** timeline, partner vs. self-serve, data migration paths (e.g., from QuickBooks).
10. **Integrations:** `IntegrationsGrid` (top 24) + API notes.
11. **Security & compliance:** SOC 1/2, GAAP/IFRS, IRS/CRA e-filing, data residency.
12. **US vs. Canada notes:** availability, CAD billing, GST/HST, French UI, local support hours.
13. **Customer support:** channels, hours (ET/PT), SLA, community, training.
14. **What users say:** RatingDistribution + 3 featured `UserReviewCard`s + "Read all {n} reviews".
15. **Alternatives:** `AlternativesCarousel` (3–6).
16. **Comparisons:** `ComparisonsGrid` (this product vs. its top rivals).
17. **FAQ.**
18. **Methodology & changelog:** "How we reviewed {Product}" plus a "What's changed" version list.

CTA placements (each tracked separately): hero, sticky rail, after the verdict, after pricing, end of article, mobile sticky bar. At most one green CTA visible per viewport.

### 12.5 `/reviews/{product}/pricing`: "{Product} Pricing {{EDITORIAL_YEAR}}: Plans, Costs & Hidden Fees"
Plans (US/CA toggle) · what each plan includes (full feature list) · CostCalculator · price history · hidden and implementation costs · discounts (only documented ones) · "Is it worth it?" · pricing vs. alternatives table · FAQ. For quote-based products: published ranges from credible sources (cited), typical cost drivers (entities, users, modules), and a negotiation checklist.

### 12.6 `/reviews/{product}/user-reviews`
Rating summary + distribution, sub-rating bars, ReviewFilters, a paginated list of `UserReviewCard`s, and a "Write a review" CTA. When there are fewer than 3 reviews, show an honest empty state: "Not enough verified reviews yet. Use it? Share your experience." **AggregateRating JSON-LD only when the count is ≥ 1 and from real reviews.**

### 12.7 `/reviews/{product}/alternatives`: "Best {Product} Alternatives {{EDITORIAL_YEAR}}"
Why people switch (from reviews and testing) · a ranked list (ProductCards) with a "Better than {Product} for…" line on each · comparison table · FAQ.

### 12.8 Compare
- **`/compare/{a}-vs-{b}`** (editorial):
  - two-column sticky header (logos, scores, CTAs)
  - "Quick verdict: Choose A if… / Choose B if…"
  - winners table by criterion, CriteriaBars
  - pricing side by side (market-aware)
  - FeatureMatrix, integrations overlap
  - US/CA notes, migration between them
  - FAQ
- **`/compare?p=a,b,c`** (tool, up to 4 products, `noindex`): FeatureMatrix, pricing, scores and CTAs for each column.

### 12.9 Segment and best-of pages
`/{category}/{segment}` and `/best/{slug}`: same template as the category page but focused on one audience ("Best Accounting Software for Construction Companies"). Each needs **unique intro, criteria and picks**. No boilerplate swaps.

### 12.10 Guides `/guides/{slug}`
- Article template: H1, dek, byline, featured image (from the image library), TOC, MDX body with whitelisted components (`<ProductMention/>`, `<ProsCons/>`, `<PricingTable/>`, `<Callout type="us|ca|tip|warning"/>`, `<Checklist/>`, `<StatTile/>`, `<ComparisonTable/>`).
- Then: related reviews, FAQ, newsletter.
- Types: buyer's guides, how-tos ("How to close the books faster"), migration guides ("Moving from QuickBooks to Sage Intacct"), glossary ("What is multi-entity consolidation?") and analysis ("Accounting software price increases in 2027").

### 12.11 Shortlist wizard `/shortlist` (and inline)
1. What do you need? (category: big tiles with icons)
2. Company size (1–10, 11–50, 51–200, 201–1,000, 1,000+)
3. Where do you operate? (US · Canada · Both). If Canada: "Do you need French-language support?"
4. Must-haves (multi-select chips, specific to the category: e.g., multi-entity, project accounting, payroll, inventory)
5. Budget per month (ranges in the market's currency) and timeline

Then the result: the top 3 matches with a "why it fits" line each, scores, prices and CTAs, plus "Compare these 3". Optional "Email me this shortlist" with an unchecked express-consent checkbox (CASL) and Turnstile. Results are computed server-side from scores, features and fit. Store the answers.

### 12.12 Write a review `/write-a-review/{product}`
Auth required (magic link, Google or LinkedIn).
- Steps: role and company context → sub-ratings → likelihood to recommend → pros, cons, body (minimum 150 characters each, with helpful prompts) → "Did you switch from another product?" → optional proof of use (private upload) → declarations ("I'm not employed by the vendor or a competitor"; disclose any incentive).
- Every review goes into a moderation queue. Confirmation email via Resend.

### 12.13 Account
Saved products, my reviews (with status), compare history, email preferences, delete account (PIPEDA/CCPA right to delete).

### 12.14 Trust pages (these are a ranking factor; write them properly)
- `/methodology`: scoring criteria and weights (§13), testing process, price verification cadence, award rules, update policy, conflicts of interest.
- `/how-we-make-money`: affiliate model explained plainly, networks used (Impact, etc.), a statement that rankings aren't sold, how sponsored units are labeled.
- `/editorial-policy`: independence, fact-checking, corrections policy (a "Report an error" form), AI-use policy (AI may assist drafting; humans test, verify and sign off; no AI-generated reviews of experience).
- `/about`: mission and the real team. `/authors/{slug}`: bio, credentials, LinkedIn, articles.
- `/for-vendors`: how to submit product info and pricing updates; listings are free; how to request a correction; how sponsored placements (if ever) are labeled and kept separate from rankings.

### 12.15 Legal pages
Privacy (CCPA/CPRA notice at collection, other US state rights, PIPEDA, Quebec Law 25 with the named privacy officer, cross-border transfer disclosure, GPC honored), Terms, Cookie policy, Do Not Sell or Share, Accessibility statement (WCAG 2.2 AA target plus a contact). **A qualified lawyer must review these before launch. Generated text is a draft.**

### 12.16 System pages
- **404:** illustration S-20, search box and popular categories.
- **500:** a calm message plus status.
- **Offline-tolerant** images.

---

## 13. Scores, ratings and awards (methodology v1)

**`{{SCORE_NAME}}` (0–100)** = weighted editorial sub-scores, each 0–100 against a written rubric:

| Criterion | Weight | What we measure |
|---|---|---|
| Functionality & depth | 25% | Core workflows, reporting, automation, vertical features |
| Ease of use | 15% | Time to complete benchmark tasks, navigation, learning curve |
| Value for money | 15% | 3-year TCO for a reference company vs. category median |
| Implementation & onboarding | 10% | Time to go live, partner availability, migration tools |
| Customer support | 10% | Channels, hours (ET/PT), response tests, documentation |
| Integrations & ecosystem | 10% | Native integrations, marketplace, API quality |
| Scalability | 5% | Multi-entity, multi-currency (USD/CAD), user/transaction limits |
| Security & compliance | 5% | SOC 1/2, permissions, audit trail, GAAP/IFRS, IRS/CRA support |
| North American fit | 5% | US and Canadian tax/payroll support, CAD billing, French UI, local support |

- **User rating (1–5 stars)** is a separate number, from approved user reviews only, displayed separately. It is never blended into the editorial score.
- **Rounding:** score is an integer, stars use one decimal. The same function (`/lib/scoring.ts`) is used everywhere.
- **Awards (`{{AWARD_NAME}} {{EDITORIAL_YEAR}}`):** awarded per category and segment to the highest score among products that fit the segment, with a minimum score of 80, tested within the last 12 months. Each award shows its rationale. A badge SVG is provided for vendors: a shield outline with the year, no stars or sparkles.

---

## 14. Content system (senior US/Canadian B2B writer brief)

### 14.1 Voice and style
- **Who's writing:** a former controller or payroll manager turned reviewer. Direct, specific and numerate. Respects the reader's time.
- **US English** (organization, license (noun and verb), color, check). Spell out acronyms on first use (ASC 606, GST/HST).
- Short paragraphs (2–4 sentences). Active voice. Second person. Concrete numbers ("closed a 3-entity month in 4 days instead of 9").
- Headings are the questions buyers actually search ("How much does Sage Intacct cost?", "Is Sage Intacct good for nonprofits?").
- Every claim is either tested ("In our test…"), sourced (linked, with a date), or clearly marked as opinion.
- Dates: "November 28, 2026". Money: "$1,250 per month" (US), "$1,690 CAD per month" (CA). Ranges: "$15–$30".

### 14.2 Product reviews: depth requirements (no templates)
Each review is **2,500–5,000 words**, depending on product complexity. It is **not** a fill-in-the-blanks template. Structure follows what matters for *that* product: a construction ERP review leads with job costing and WIP, and a payroll review leads with tax filing accuracy and pay-run speed. Every review **must contain**:
1. **A unique angle** stated in the first 100 words (what's genuinely different about this product in 2027).
2. **Testing evidence:** what was tested, when, on which plan, with what sample data. Mark it honestly: hands-on, guided demo, or documentation-based.
3. **≥ 3 realistic North American scenarios.** For example:
   - "a 40-person HVAC contractor in Ontario with 3 crews"
   - "a 6-entity Texas healthcare group"
   - "a Vancouver SaaS startup billing in USD and CAD"
   - "a Chicago nonprofit with restricted grants"
4. **Real numbers:** pricing math for a reference company (US and CA), implementation timeline in weeks, and observed task times.
5. **≥ 8 annotated real screenshots** (captured by the team; captions explain what you're looking at).
6. **"Who should skip it"**, with the better alternative named.
7. **A competitive frame:** how it stacks up against its 2–3 closest rivals, linked to the comparison pages.
8. **US vs. Canada specifics** where they differ.
9. **Implementation & migration reality** (common pitfalls and data you can't migrate).
10. **A sourced pricing table** with a verification date.
11. **A FAQ** built from real search questions (People Also Ask, forums, sales-call questions).
12. **Expert input:** a real, attributed quote from a CPA, payroll professional or implementation partner, where possible.

**Uniqueness guardrails:**
- No two reviews share an H2 sequence.
- No sentence longer than 8 words is reused across reviews (check this with a script in CI against published content).
- Intros never open with a definition ("X is a software that…").

### 14.3 Banned phrases (lint the content with a script)
"In today's fast-paced business world", "game-changer", "seamless(ly)", "robust", "cutting-edge", "revolutionize", "unlock", "elevate", "supercharge", "delve", "leverage" (as a verb), "comprehensive solution", "look no further", "it's important to note", "in conclusion", "navigate the landscape", "a testament to", "whether you're a … or a …", unexplained superlatives ("the best") without a criterion, and em-dash chains.

### 14.4 Honesty rules (FTC and Competition Bureau)
- Never claim hands-on testing that didn't happen.
- Never present AI-drafted text as personal experience.
- Never use fabricated quotes, customer stories, review counts or "X businesses trust us" numbers.
- Disclose the affiliate relationship in context ("We earn a commission if you buy Sage Intacct through our link").
- Corrections are dated and visible in the changelog.

### 14.5 Category pages, comparisons, guides
- **Category:** picks justified by specific criteria, a unique buyer's guide per category, US and Canadian sections, a FAQ.
- **Comparisons:** a decisive verdict up front ("Choose Sage Intacct if you run 3+ entities and need dimensional reporting; choose NetSuite if you need native inventory and order management…"). Never "it depends" without saying on what.
- **Guides:** task-focused, with checklists and calculators, linking to the relevant money pages naturally (2–5 contextual product mentions, never forced).

### 14.6 US vs. Canada localization checklist (apply to every piece)
- **US:** IRS, 1099-NEC/W-2, state payroll and sales tax nexus, GAAP, ASC 606, SOC reports, ACH. Support hours in ET/PT.
- **Canada:** CRA, GST/HST/PST/QST, T4/T4A, ROE, provincial employment standards, CPP/QPP and EI, French (Québec / Bill 96 relevance), CAD billing and payment rails (Interac/EFT), data residency questions.
- **Both:** multi-currency (USD/CAD) handling and cross-border entities.

### 14.7 Seed catalog (verify each item's current availability, ownership and pricing before publishing)

**Finance & accounting**
- **Accounting (small business):** QuickBooks Online, Xero, FreshBooks, Zoho Books, Wave, Sage Accounting (CA), Sage 50 (US and CA editions), Patriot Accounting (US), Kashoo (CA)
- **Mid-market accounting / financial management:** **Sage Intacct**, Oracle NetSuite, Microsoft Dynamics 365 Business Central, Acumatica, Certinia, Workday Financial Management
- **ERP:** NetSuite, Business Central, Acumatica, Sage X3, Sage 100, Epicor Kinetic, Infor CloudSuite, SAP Business One, Odoo, SYSPRO
- **AP automation:** BILL, Tipalti, Stampli, AvidXchange, Plooto (CA), Ramp Bill Pay, Melio
- **Expense management & cards:** Ramp, Brex, Expensify, Navan, Emburse, SAP Concur, Float (CA), BILL Spend & Expense
- **FP&A:** Planful, Workday Adaptive Planning, Cube, Vena (CA), Datarails, Pigment, Sage Intacct Planning
- **Sales tax:** Avalara, Vertex, Stripe Tax, Sovos, Anrok
- **Billing / subscriptions:** Chargebee, Maxio, Recurly, Zuora, Stripe Billing
- **Nonprofit / fund accounting:** **Sage Intacct**, Blackbaud Financial Edge NXT, Aplos, MIP Fund Accounting
- **Construction accounting:** **Sage Intacct Construction**, **Sage 300 CRE**, Foundation Software, Trimble Viewpoint Vista and Spectrum, Jonas Construction (CA), CMiC (CA), Acumatica Construction Edition
- **Real estate / property:** **Sage Intacct Real Estate**, Yardi, AppFolio, Buildium, Entrata, MRI Software

**People**
- **Payroll (US):** ADP RUN, Gusto, Paychex Flex, Rippling, OnPay, QuickBooks Payroll, Paylocity, Paycom, Paycor, Justworks, Patriot Payroll
- **Payroll (Canada):** Wagepoint, Payworks, Dayforce, ADP Canada, Employment Hero, Knit People, **Sage Payroll (CA)**, QuickBooks Payroll (CA), Wave Payroll, Nethris
- **HR/HRIS:** BambooHR, Rippling, HiBob, Paylocity, Paycom, Workday HCM, UKG, Gusto, Justworks, Employment Hero, **Sage HR**, Zoho People, Deel
- **PEO/EOR:** Justworks, TriNet, Insperity, ADP TotalSource, Rippling PEO, Deel, Oyster, Remote, Velocity Global
- **Recruiting/ATS:** Greenhouse, Lever, Ashby, Workable, JazzHR, iCIMS, Breezy HR, Teamtailor
- **Time & scheduling:** Homebase, Deputy, When I Work, Connecteam, QuickBooks Time, Clockify, 7shifts (CA)

**Operations**
- **Inventory:** Cin7, Fishbowl, inFlow (CA), Katana, Zoho Inventory, Sortly, SOS Inventory
- **Manufacturing ERP/MRP:** Epicor Kinetic, Plex, MRPeasy, Katana, JobBOSS², ProShop, Sage X3, SYSPRO, Global Shop Solutions
- **Construction management:** Procore, Autodesk Construction Cloud, Buildertrend, Fieldwire, JobTread, Contractor Foreman
- **Field service:** ServiceTitan, Jobber (CA), Housecall Pro, FieldEdge, Workiz, Service Fusion, simPRO, BuildOps
- **Project management:** Asana, monday.com, ClickUp, Smartsheet, Wrike, Jira, Notion, Teamwork.com, Basecamp
- **Procurement:** Coupa, Procurify (CA), Zip, Precoro, Order.co

**Sales & customers**
- **CRM:** HubSpot, Salesforce, Pipedrive, Zoho CRM, Dynamics 365 Sales, Freshsales, Close, Copper, Attio
- **POS:** Square, Clover, Shopify POS, Lightspeed (CA), Toast, TouchBistro (CA), SpotOn, Revel
- **Help desk:** Zendesk, Freshdesk, Intercom, Help Scout, Gorgias, Zoho Desk, Front
- **Email marketing:** Mailchimp, Klaviyo, Constant Contact, Brevo, ActiveCampaign, Kit (CASL notes required)

**Accounting firms**
- **Practice management:** Karbon, Canopy, TaxDome, Financial Cents, Jetpack Workflow, Ignition
- **Professional tax:** Drake Tax, UltraTax CS, Lacerte, ProConnect, CCH Axcess (US); TaxCycle, CCH iFirm, TaxPrep (CA)

### 14.8 Launch content plan (first 30 pieces, in priority order)

| # | Piece | Market | Intent |
|---|---|---|---|
| 1 | Sage Intacct Review | US+CA | Money |
| 2 | Sage Intacct Pricing | US+CA | Money |
| 3 | Sage Intacct vs NetSuite | US | Money |
| 4 | Sage Intacct vs QuickBooks Online (when to upgrade) | US | Money |
| 5 | Sage Intacct vs Microsoft Dynamics 365 Business Central | US | Money |
| 6 | Sage Intacct vs Acumatica | US | Money |
| 7 | Sage Intacct Alternatives | US | Money |
| 8 | Best Accounting Software for Mid-Sized Businesses | US | Money |
| 9 | Best Multi-Entity Accounting Software | US | Money |
| 10 | Best Nonprofit (Fund) Accounting Software | US | Money |
| 11 | Best Construction Accounting Software | US | Money |
| 12 | Best Accounting Software for SaaS Companies (ASC 606) | US | Money |
| 13 | Outgrowing QuickBooks: Signs and a Migration Guide | US | Feeder |
| 14 | Best Cloud ERP for Growing Companies | US | Money |
| 15 | Best Accounting Software for Professional Services Firms | US | Money |
| 16 | Best Accounting Software in Canada | CA | Money |
| 17 | Sage Accounting Review (Canada) | CA | Money* |
| 18 | Sage 50 Review (Canada) | CA | Money* |
| 19 | Sage Accounting vs QuickBooks Online (Canada) | CA | Money* |
| 20 | Best Payroll Software in Canada | CA | Money* |
| 21 | Sage Payroll Review (Canada) | CA | Money* |
| 22 | Accounting Software That Handles GST/HST/QST Properly | CA | Feeder |
| 23 | Best Accounting Software for Québec Businesses (French + QST) | CA | Money* |
| 24 | Best Accounting Software for Small Business | US | Authority |
| 25 | Best Payroll Software | US | Authority |
| 26 | Best HR Software | US | Authority |
| 27 | Best ERP Software | US | Authority |
| 28 | Best AP Automation Software | US | Authority |
| 29 | NetSuite Review | US | Authority |
| 30 | QuickBooks Online Review | US | Authority |

`*` = confirm in Impact that this Sage product commissions in CA. If it doesn't, publish it anyway for authority, with non-affiliate links.

---

## 15. Affiliate engine

1. **Links** live only in `affiliate_links`. Components never hard-code vendor URLs. They render `<AffiliateCTA product="sage-intacct" placement="hero" />`.
2. `<AffiliateCTA>` resolves the market from the cookie, then picks the active link for that `(product, market)`. If there isn't one, it falls back to a plain `website_url` with `rel="nofollow noopener"` and a "Visit Website" label (or hides the CTA if `hideWhenNoAffiliate`).
3. **`/go/[slug]?p={placement}&m={market}`** (Route Handler, Node runtime):
   1. Validate the slug and placement.
   2. Rate-limit by IP hash.
   3. Ignore known bots: log them with `is_bot` and still redirect.
   4. Insert an `outbound_clicks` row and get its `click_id`.
   5. Append `subId1={click_id}` (Impact), plus `subId2={placement}` and `subId3={page_slug}`.
   6. Return **302** with `Cache-Control: no-store`, `X-Robots-Tag: noindex`, and `Referrer-Policy: strict-origin-when-cross-origin`.
4. `robots.ts` disallows `/go/`. Links carry `rel="sponsored noopener"`.
5. **Conversions:** a nightly Impact API sync (Actions) maps `subId1` → click. The admin dashboard shows clicks, conversions, EPC and revenue by page, placement, market and product.
6. **Placement rules:**
   - The disclosure is above the first CTA.
   - At most one green CTA per viewport.
   - CTAs appear where the decision happens (the verdict, the pricing section, the end of a comparison).
   - No interstitials, pop-ups or auto-redirects.
   - Exit-intent modals are banned.
7. **A/B tests** (PostHog flags, consent permitting) on CTA label and placement only. Never on rankings.

---

## 16. SEO

- **Metadata API** per route. Title templates:
  - Category: `Best {Category} Software of {{EDITORIAL_YEAR}}: Tested & Compared | {{BRAND_NAME}}`
  - Review: `{Product} Review {{EDITORIAL_YEAR}}: Pricing, Pros & Cons | {{BRAND_NAME}}`
  - Comparison: `{A} vs {B}: Which Is Better in {{EDITORIAL_YEAR}}? | {{BRAND_NAME}}`
  - Pricing: `{Product} Pricing {{EDITORIAL_YEAR}}: Plans & Real Costs | {{BRAND_NAME}}`
- Meta descriptions are 140–155 characters, specific, and include a number.
- **Canonicals** on every page. **hreflang** en-US/en-CA/x-default where pairs exist.
- **JSON-LD** (`schema-dts` types):
  - `Organization`, and `WebSite` + `SearchAction` (home)
  - `BreadcrumbList` (all pages)
  - `ItemList` of `SoftwareApplication` (category pages)
  - `SoftwareApplication` with `offers` (price, priceCurrency USD/CAD), editorial `Review` (author `Person`, `reviewRating` from `{{SCORE_NAME}}` scaled to 5) and `AggregateRating` **only from real approved user reviews** (review pages)
  - `Article` with author, `datePublished` and `dateModified` (guides)
  - `FAQPage` where there are FAQs
- **Sitemaps:** `generateSitemaps` split by type (categories, products, comparisons, guides, ca). `lastModified` is the real content update date.
- **Internal linking:**
  - Every review links to its category, 3 comparisons, its alternatives page and its pricing page.
  - Every category page links to its top 10 reviews.
  - Guides link to 2–5 money pages contextually.
  - Breadcrumbs everywhere.
- **Freshness:** "Updated" changes only on a substantive update (tracked in the version log). The title year changes only after re-review.
- **OG images:** dynamic `next/og` per page type in the brand template (Outfit headings, score bar, logo). No AI images.
- **Thin content:** faceted filter URLs are `noindex,follow`. Pagination is self-canonical.
- **Core Web Vitals** budget: §18.

---

## 17. Compliance and privacy (United States + Canada)

| Area | Requirement and implementation |
|---|---|
| **FTC Endorsement Guides** (16 CFR 255) | Clear and conspicuous disclosure near affiliate links, plus the `/how-we-make-money` page. Unambiguous wording ("We earn a commission"). |
| **FTC fake reviews rule** (16 CFR 465) | No fake or AI-fabricated reviews, no review suppression, no undisclosed insider reviews, no buying positive reviews. Incentivized reviews must be disclosed. |
| **Competition Act (Canada)** | No deceptive marketing claims. Disclose material connections. Show prices with mandatory fees (drip pricing rules) when quoting totals. |
| **CASL** (Canada anti-spam) | Express consent with an **unchecked** checkbox, the consent text stored with a timestamp, sender identification and `{{MAILING_ADDRESS}}` in every email, and one-click unsubscribe processed within 10 business days (do it instantly). |
| **CAN-SPAM** (US) | Physical address, honest subject lines, working unsubscribe. |
| **PIPEDA + Quebec Law 25** | Privacy policy naming `{{PRIVACY_OFFICER}}`. **Opt-in** consent for non-essential cookies for Québec (and, simply, all of Canada). Privacy impact assessment before transferring personal information outside Québec. Supabase `us-east-1` is disclosed as a cross-border transfer. |
| **US state privacy laws** (CCPA/CPRA and others) | Notice at collection, a "Do Not Sell or Share My Personal Information" link, **honor Global Privacy Control**, rights requests through a form. |
| **Cookie consent** | Strictly necessary cookies are always on. Analytics and marketing are **off by default for CA**. For the US they're on with notice, plus opt-out and GPC respected. Vercel Analytics is cookieless. PostHog initializes only after consent. |
| **Accessibility** | WCAG 2.2 AA (and ADA exposure in the US, AODA in Ontario). Accessibility statement page. |
| **Trademarks** | Vendor names and logos used nominatively to identify products. Follow each affiliate program's brand rules (Sage: confirm with the affiliate manager). |

---

## 18. Performance, accessibility, security

- **Budgets** (mobile, p75, Slow 4G profile):
  - LCP < 2.0s, INP < 200ms, CLS < 0.05
  - JS ≤ 170 KB gzipped on category and product pages
  - Lighthouse ≥ 95 in Performance, Accessibility, Best Practices and SEO
- **Images:** `next/image`, AVIF/WebP, explicit `sizes`, priority on the LCP image only, blur placeholders from `surface-subtle`.
- **Charts:** client components, lazy-loaded below the fold (`next/dynamic`), with SSR'd data tables.
- **Fonts:** three variable families only, `latin` subset, preloaded.
- **Accessibility:**
  - Semantic landmarks and a skip link.
  - Focus is always visible.
  - Keyboard-operable menus, tabs, carousels and dialogs.
  - Targets are ≥ 24px (44px for primary mobile actions).
  - Never color alone: pros and cons use icons plus text.
  - Charts have table fallbacks.
  - `aria-live` for filter result counts.
  - Reduced motion is honored.
  - axe checks run in CI.
- **Security:**
  - Strict CSP with nonces, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
  - Zod validation on every Server Action.
  - Turnstile and rate limits on every public write.
  - Secret key only in server-only modules.
  - RLS on everything.
  - MDX compiled with JS expressions blocked and a whitelisted component map.
  - Admin routes protected by role checks **inside** the server code (not only in `proxy.ts`).
  - Raw IPs are never stored.
  - Dependabot/Renovate is on.

---

## 19. Analytics and events

**Event names:** `view_category`, `view_product`, `filter_apply`, `sort_change`, `compare_add`, `compare_open`, `cta_click` (product, placement, market, link_kind), `shortlist_start`, `shortlist_step`, `shortlist_complete`, `newsletter_signup`, `review_start`, `review_submit`, `search_query` (no PII), `market_switch`.

**Dashboards (admin):**
- Revenue by page, placement and product
- CTR by placement
- Wizard funnel
- Top search terms with zero results (a content gap list)

---

## 20. Admin (`/admin`, role: editor or admin)

- **CRUD:** products, vendors, categories, pricing plans (with mandatory `source_url` and `verified_at`), features, integrations, scores (with rationale), awards, comparisons, guides, FAQs, authors, redirects, affiliate programs and links.
- **Editorial:** MDX editor with live preview (rendered through the same component map), save draft / publish / schedule, version history with diffs, an "Update type" toggle (minor fix vs. substantive update; only substantive updates bump "Updated").
- **Moderation:** user review queue with verification signals, approve / reject with a reason (emailed), abuse reports.
- **Health:** stale prices (> 90 days), stale reviews (> 12 months), broken affiliate links, products missing CA data, `NEEDS_VERIFICATION` fields.
- **Revenue:** clicks, conversions and EPC tables (§15).
- Every write goes to `audit_log` and calls `revalidateTag` for the affected tags.

---

## 21. Testing, CI, quality gates

- **Unit (Vitest):** `formatPrice`, scoring, market resolution, affiliate link resolution, slug rules.
- **E2E (Playwright, desktop + mobile):**
  - home search → category → filter → product → affiliate click (assert `/go` 302 and a click row)
  - compare tray flow
  - shortlist wizard
  - review submission → moderation
  - market switch shows CAD
  - consent banner behavior (CA vs. US via a mocked header)
  - 404
- **Accessibility:** `@axe-core/playwright` on every template, zero serious or critical violations.
- **Lighthouse CI** on 5 key templates against the budgets in §18.
- **Custom lint rules:**
  - Fail on `rounded-full` outside avatar, radio and switch files.
  - `no-restricted-imports` for the banned Phosphor icons (§9.7).
  - Fail on raw hex colors in components (tokens only).
  - Content lint for banned phrases (§14.3) and the reused-sentence check.
- **CI (GitHub Actions):** typecheck → lint → unit → build → Supabase migration check plus type freshness → E2E on the preview URL → Lighthouse.

---

## 22. Build phases and acceptance criteria

| Phase | Scope | Done when |
|---|---|---|
| **0. Foundation** | Scaffold with the latest versions, pnpm, strict TS, ESLint/Prettier, env validation, fonts, Tailwind `@theme`, CI skeleton, Vercel + Supabase projects | `pnpm build` passes, the CI pipeline is green, and the `/styleguide` route shows tokens and typography |
| **1. Design system** | Every component in §11 with all states, in `/styleguide` | Visual QA at 375/768/1280/1440. axe is clean. No pill shapes and no banned icons (lint passes). |
| **2. Data layer** | Supabase migrations (§7), RLS, RPCs, types, seed (categories, 40 products with `NEEDS_VERIFICATION` where unknown, markets, Sage affiliate program rows) | RLS tests prove anonymous users can't read drafts, clicks or tracking URLs. Types are generated. |
| **3. Global UI** | Header, mega menu, search palette, sub-bar, disclosure, footer, market system, consent, compare tray | Keyboard-complete. The CA cookie shows the CAD banner. Consent behaves by geo. |
| **4. Templates** | Home, category, product (+ pricing, user reviews, alternatives), compare (editorial + tool), guides, segment pages | Each template renders from seed data, passes Lighthouse ≥ 95, and has valid JSON-LD (Rich Results test). |
| **5. Affiliate engine** | `AffiliateCTA`, `/go` route, click logging, Impact sync job, revenue dashboard | E2E proves a click row plus the sub-ID on the redirect. The disclosure is visible above the first CTA on every money page. |
| **6. UGC & accounts** | Auth (magic link, Google, LinkedIn), saved products, review submission, moderation, emails | Full flow works. Unapproved reviews are never public. CASL consent is stored. |
| **7. Content** | Publish trust pages and the first 10 pieces from §14.8 following §14 | Every piece passes the content lint, has sources and verification dates, and has been human-reviewed. |
| **8. Hardening** | Security headers, CSP, rate limits, Sentry, performance tuning, sitemaps, robots, OG images | Budgets met, zero high-severity issues, sitemaps validate. |
| **9. Launch** | Final checklist (§23), legal review, Impact approval, live affiliate links | Every item in §23 is ticked. |

---

## 23. Launch checklist (definition of done)

- [ ] All `{{PLACEHOLDERS}}` replaced. No `NEEDS_VERIFICATION` left on published pages.
- [ ] Approved in the Sage USA & Canada program on Impact. Tracking links loaded per product and market. Commissionable products confirmed for **CA** and **US**. Brand-bidding, trademark and coupon rules recorded.
- [ ] Every price shows its currency, unit and a verification date under 90 days old. USD/CAD toggle tested.
- [ ] Disclosure visible above the first affiliate link on every page. `/how-we-make-money` published.
- [ ] No fake reviews, ratings, stats, testimonials or personas anywhere (manual audit).
- [ ] Author pages for real people with credentials. Bylines link to them.
- [ ] Privacy, Terms, Cookies, Do Not Sell or Share, and Accessibility reviewed by counsel. Privacy officer named. GPC honored.
- [ ] CASL-compliant newsletter (express consent, address, unsubscribe).
- [ ] Lighthouse ≥ 95 on 5 templates (mobile). CWV budgets met. axe is clean.
- [ ] JSON-LD validated. Sitemaps submitted to Google Search Console and Bing Webmaster Tools (US) and set to target the US and Canada as appropriate.
- [ ] `/go/` disallowed in robots. Links are `rel="sponsored"`.
- [ ] Error monitoring, uptime check and nightly jobs running. Backups (Supabase PITR) enabled.
- [ ] Lint shows zero `rounded-full` violations and zero banned icons. Only Outfit, Work Sans and Nunito Sans load (check the Network tab).
