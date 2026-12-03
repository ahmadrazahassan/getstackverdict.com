# Sage US strict affiliate review: GetStackVerdict

- **Reviewed:** December 3, 2026
- **Method:** the prompt in `08_SAGE_US_STRICT_REVIEW_PROMPT.md`
- **Site:** https://www.getstackverdict.com (commit `f3f2d04`)
- **How it was checked:**
  - Live HTML was fetched straight from Vercel. This computer's router still serves an old DNS record for `www`; public DNS from Google and Cloudflare is correct.
  - Desktop (1440px) and mobile (390px) were checked on a local production build of the same commit.
- **Ignored, as instructed:** domain, domain age, launch date, traffic, backlinks, and the number of user reviews.

## 1. Verdict: REJECT

> Strong mid-market Sage Intacct content, but your cookie policy says no analytics run while analytics load for every visitor, reviews have no named expert behind them, and the trust pages make promises the site doesn't keep; please fix these and reapply.

## 2. First impression (Pass 1)

- **Who is it for?** It's clear: "Finance, payroll and HR software for growing companies … for the owners, controllers and CFOs who choose them". There's also a hero link: "Outgrowing QuickBooks or spreadsheets? Compare mid-market financials".
- **Would Sage Intacct fit?** Yes. It's the homepage's featured review, and #1 in Accounting, ERP and Nonprofit.
- **Do I trust it?** Enough to keep reading. The "Rankings are never for sale" bar, real prices and a consistent design all look professional.

**Gut verdict:** likely approve, pending the trust checks. Pass 2 changed that.

## 3. Pages checked

| Page | Desktop | Mobile 390px |
|---|---|---|
| / | ✓ | ✓ |
| /accounting-software | ✓ | ✓ |
| /erp-software | ✓ | ✓ |
| /reviews/sage-intacct | ✓ | ✓ |
| /guides/sage-intacct-pricing | ✓ | ✓ |
| /compare/netsuite-vs-sage-intacct | ✓ | ✓ |
| /sage | ✓ | ✓ |
| /about, /contact | ✓ | ✓ (About) |
| /how-we-make-money, /methodology, /editorial-policy, /for-vendors | ✓ | not verified |
| /privacy, /cookies, /do-not-sell-or-share | ✓ (live HTML) | ✓ (privacy) |
| Cookie banner | ✓ | ✓ |
| All 193 sitemap URLs and every internal link | ✓ all 200, no dead links | n/a |

## 4. Scorecard

| # | Criterion | Score | Evidence | Main issue |
|---|---|---|---|---|
| 1 | Professional look and build | 8 | Consistent design; 0 broken images; no horizontal scroll at 390px; all 193 pages return 200 | "BEST FREE OPTION: Wave · Starting at $19/month" (/accounting-software); mobile Intacct review is 33,057px tall; 10 "Get a Demo" buttons on one page |
| 2 | Audience fit | 8 | IRS 1099, sales-tax nexus and ASC 606 guides; "Outgrowing QuickBooks"; USD and CAD | Much of the homepage is US small-business payroll and HR (Gusto, OnPay, Wave), which Sage US doesn't target |
| 3 | Content depth and expertise | 6 | Deep, dated, sourced copy. Sage 50 US prices ($132.17, $182.50, $271.17/mo) match sage.com exactly | All 39 reviews are "Research-based review"; byline is "GetStackVerdict Editorial Team"; the only named person has no bio or credentials |
| 4 | Trust and legal | **6** | Named owner; Do Not Sell page; Global Privacy Control honored; newsletter consent box unchecked by default | Cookie policy: "we don't currently run any analytics … it will load only after you agree", yet Vercel Web Analytics runs before consent; Accept and Reject buttons aren't equal weight; the lone Intacct review has no source or verification label |
| 5 | Transparency | **7** | Disclosure at the top of review, category and comparison pages; links marked `rel="sponsored"`; weights published | Methodology says "every review shows … whether they were verified" (not true); homepage says "test products hands-on as our lab grows" (0 of 39 are) |
| 6 | Brand safety and Sage representation | 8 | Correct names; no claimed partnership; no coupons or ads; "Where Sage Intacct falls short" section; no "Sage login" style pages | Sage holds #1 in 4 of 6 categories and 11 of 39 products, scored without testing, which looks tilted |
| 7 | Completeness and freshness | 9 | 39 products, 18 comparisons, 33 guides; updated Nov 28 to Dec 1, 2026; no stubs | none |
| 8 | Conversion value for Intacct | 9 | Intacct pricing, implementation and QuickBooks-migration guides; vs NetSuite, Business Central, Acumatica and MIP; nonprofit and construction editions | none |
| | **Average** | **7.63** | | Clears 7.5, but Trust (6) and Transparency (7) are under 8, and one automatic-rejection item fails |

## 5. Automatic-rejection check

| Rule | Result | Evidence |
|---|---|---|
| Unreachable, broken or placeholder | Pass | Live site returns 200; no placeholder text |
| Disclosure missing, misleading or footer-only | Pass | Top-of-page disclosure on every page with vendor links; the homepage has no `/go/` links |
| False Sage relationship | Pass | How we make money: "When we take part in a vendor's program…" |
| Fabricated or unattributed reviews | **Warning** | One 5.0 review (Logan Prescott). It reads like marketing copy ("can help businesses manage…") and shows no source or verification label |
| Policy contradicts behavior | **Fail** | `/cookies`: "we don't currently run any analytics … If we add one, it will load only after you agree". `/_vercel/insights/script.js` returns 200 live and loads for everyone |
| Wrong audience | Pass | North American finance buyers |
| Coupon or cashback | Pass | None |
| Brand-unsafe content or ads | Pass | None |

## 6. Key reasons

1. **Privacy contradiction.** Analytics were added in the latest commit without updating the policy or the banner. A careful reviewer sees the banner ask permission for analytics that is already running.
2. **No expert behind the reviews.** A CFO-facing site rates "Ease of use 82 vs 72" and "Customer support 82 vs 70" (Intacct vs NetSuite) without testing either product, under an anonymous team byline.
3. **Trust pages promise more than the site does:** verification labels, hands-on testing, and "Our editors read every message" from a site with one named person.
4. **A lone, generic 5-star review** on the brand you're applying to, with no source shown.

## 7. Deal-breakers

1. Make analytics match the policy.
2. Put a named, credentialed person on the reviews.
3. Show the source and verification status on every user review.
4. Remove or fix every trust-page claim the site doesn't meet.

## 8. Strengths

- The best Sage Intacct buying journey this program usually sees: pricing, implementation, migration, nonprofit, construction, and four competitor head-to-heads.
- Accurate Sage pricing that matches sage.com to the cent.
- Clean build: 193 pages, no broken links, no layout breakage on mobile.
- Proper disclosures, `rel="sponsored"`, outbound labels, a Do Not Sell page and Global Privacy Control support.
- Balanced Intacct copy that names weaknesses: "No public pricing", "3–6 month implementations need a strong partner".

## 9. Fix plan

### High (each blocks approval)

1. **Analytics vs policy.**
   - **Where:** `app/(site)/layout.tsx:10` renders `<Analytics />` unconditionally. `lib/data/legal.ts` lines 32, 257, 269–271 and 329 say no analytics run.
   - **Fix:** load Analytics only after the visitor opts into analytics. That matches the banner, and Canadian visitors default to off. Then rewrite the cookie and privacy text to name Vercel Web Analytics.
   - **Raises:** Trust 6 → 8 and clears the automatic rejection.
2. **Named expert.**
   - **Where:** `components/review/byline.tsx` still says author profiles get added "before launch"; About gives the owner no bio.
   - **Fix:** give the owner a real bio, background, photo and LinkedIn, and put a real person's name on reviews instead of "Editorial Team". If a CPA or controller reviews the finance content, add "Reviewed by". Use real people only.
   - **Raises:** Content 6 → 8.
3. **Review labels.**
   - **Where:** `components/review/review-card.tsx:88` only shows a label when a review is verified.
   - **Fix:** show "Not verified" and "Source: imported with permission from …" for every other review. Hide the header star summary until a product has 3 or more reviews.
   - **Raises:** Trust and Transparency.
4. **Trust-page claims.**
   - **Fix:** remove "test products hands-on as our lab grows" from the homepage, change "Our editors read every message" (/contact), and make the methodology's "Ease of use" definition match research-based scoring. Better still, run a guided Sage Intacct demo with Sage or a partner, and relabel that review "Guided vendor demo" with screenshots.
   - **Raises:** Transparency 7 → 8 and above.

### Medium

5. **Cookie buttons.** In `components/site/cookie-consent.tsx:107–111`, give Reject and Accept the same style. The code comment already promises "equal-weight choices". **Raises:** Trust.
6. **Free plans shown as paid.** `lib/format.ts:62` skips $0 plans, so Wave ("Best free option") shows $19/month and Zoho Books shows $20/month. Show "Free plan" or "Free · paid from $19/mo". **Raises:** Look.
7. **Too many Sage buttons.** The Intacct review has 10 "Get a Demo" links. Keep the hero, verdict, one pricing card and the sticky bar. **Raises:** Brand safety.

### Low

8. Split Accounting rankings by company size, so a quote-only mid-market system doesn't top a list that also covers freelancers.
9. Shorten the mobile review and category pages (about 33,000px).
10. Redirect reversed comparison URLs to the canonical one: `/compare/sage-intacct-vs-netsuite` returns 404.
11. Add a mailing address or PO box. Newsletter emails legally need one under CAN-SPAM and CASL.
12. Confirm that info@, hello@ and partners@ actually receive mail. MX points to livemail.co.uk.

## 10. Questions for the publisher

- Monthly US and Canadian visitors.
- Traffic sources.
- Reader company size and roles.
- Promotional methods: paid search, Sage brand-keyword bidding, email.
- Who writes and checks the finance content.

## 11. Message to the publisher

> Thank you for applying to the Sage USA & Canada Affiliate Program. Your Sage Intacct coverage (pricing, implementation, migration and comparisons) is among the strongest we see, and your Sage pricing is accurate. We can't approve the site yet. Your cookie policy states no analytics run, but analytics load for every visitor before consent. Your reviews carry no named author or credentials, and your methodology promises verification labels and hands-on testing the site doesn't yet show. Please align the policies with the site, add the people behind the reviews, and label user reviews by source. We'd welcome a reapplication once that's done.

## 12. Not verified

- Traffic and the impact.com application text.
- Whether the three email addresses deliver.
- The origin of the imported review.
- How the outbound redirect behaves on live (local only).
- Mobile layout of the methodology and legal pages.

## 13. Confidence: 85%

Fixing High items 1–4 would most likely move this to **APPROVE WITH CONDITIONS**. A named finance expert plus a guided Intacct demo would move it to **APPROVE**.
