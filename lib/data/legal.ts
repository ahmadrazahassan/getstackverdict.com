import { site } from "@/lib/site";

/*
 * Legal documents. Every statement here must match what the site actually does
 * (data collected in app/actions.ts, app/go, app/(site)/write-a-review; cookies in lib/market-shared.ts,
 * proxy.ts and Supabase auth). If you add analytics, advertising pixels, a new form or a new provider,
 * update the Privacy Policy, Cookie Policy and Do Not Sell page in the same change.
 */

export const LEGAL_UPDATED = "2026-12-01";

const owner = site.owner.name;
const email = site.contactEmail;

export const LEGAL_DOCS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/do-not-sell-or-share", label: "Do Not Sell or Share" },
  { href: "/accessibility", label: "Accessibility Statement" },
  { href: "/review-guidelines", label: "Review Guidelines" },
  { href: "/how-we-make-money", label: "Affiliate Disclosure" },
] as const;

/* ------------------------------------------------------------------ */

export const privacyPolicy = `
## Privacy at a glance

- We collect only what we need: your email address if you subscribe, write a review or contact us, and limited, de-identified data about clicks to vendor websites.
- We **don't sell** your personal information, and we **don't share** it for targeted advertising.
- We don't use third-party analytics or advertising cookies.
- You can ask to see, correct or delete your information at any time by emailing ${email}.

## Who we are

${site.name} (${site.domain}) is an independent software review website for businesses in the United States and Canada. It is owned and operated by **${owner}**.

${owner} is responsible for how ${site.name} handles personal information, and is the person in charge of the protection of personal information for the purposes of Québec's privacy law. You can reach ${owner} at **${email}**.

## Information we collect

### Information you give us

- **Newsletter.** Your email address, the market you chose (US or Canada), the page where you signed up, and a record of your consent: the wording you agreed to and when you agreed.
- **Contact form.** Your name, email address, the topic you chose and your message.
- **Reviews.** To write a review, you confirm your email address through a one-time sign-in link. Your review includes what you enter: ratings, review text, the name you want displayed and, if you choose to provide them, your job title, company size, industry, country, state or province, how long you've used the product, your role in choosing it, and whether you received an incentive.
- **Shortlist tool.** Your answers (such as the type of software, company size and budget) and the products we recommend. The shortlist tool doesn't ask for your name or email address.

### Information collected automatically

- **Clicks to vendor websites.** When you click a link to a vendor, we record the product, the page and position of the link, your market, your approximate country and region (derived by our hosting provider from your IP address), whether you're on a mobile or desktop device, the referring website, and a salted, one-way hash of your IP address. **We never store your IP address itself.** We use this to count clicks, filter out bots and fraud, and understand which content helps readers.
- **Technical logs.** Like most websites, our hosting and database providers keep standard technical logs (such as IP address, browser type and time of request) to operate and secure their services.
- **Cookies and similar technologies.** See our [Cookie Policy](/cookies).

### Information we don't collect

We don't collect payment card details, government identification numbers or other sensitive personal information, and we don't knowingly collect personal information from children.

## How we use information

- To operate the site, including remembering your market and preferences.
- To send the newsletter you asked for.
- To reply to your messages and act on corrections.
- To publish and moderate reviews, and to prevent fake, duplicate or conflicted reviews.
- To measure which content is useful and to reconcile affiliate commissions.
- To keep the site secure, prevent abuse and meet our legal obligations.

We don't use your personal information to make automated decisions that have legal or similarly significant effects on you.

## What we publish

When a review you wrote is approved, we publish your display name, your ratings and review text, the optional details you chose to provide (such as job title, company size, industry, country and how long you've used the product), and a note if you received an incentive. **We never publish your email address.**

## How we share information

We don't sell personal information, and we don't share it for cross-context behavioral advertising. We share it only in these cases:

- **Service providers** that process it for us under contract and only on our instructions: our database and sign-in provider (Supabase, which stores our data in the United States), our website hosting provider and, when we send newsletters, our email delivery provider.
- **Affiliate networks and vendors, in limited form.** When you click an affiliate link, the destination receives a random click reference, the position of the link and the page it was on, so a commission can be matched to the click. We don't pass your name, email address or IP address. The vendor or affiliate network may set its own cookies on its own website under its own privacy policy.
- **Legal reasons.** When required by law, or when needed to protect the rights, property or safety of ${site.name}, our readers or others.
- **Change of ownership.** If ${site.name} is sold or transferred, personal information may be transferred as part of that transaction, and this policy will continue to apply to it.

## How long we keep information

- **Newsletter:** until you unsubscribe. We keep a record that you unsubscribed so we don't email you again.
- **Contact messages:** for as long as needed to handle your message and any follow-up, then deleted.
- **Reviews and sign-in details:** for as long as your review is published or your account is in use, or until you ask us to delete them.
- **Click records and shortlist answers:** these don't identify you directly. We keep them in de-identified form for statistics.
- **Technical logs:** for our providers' standard retention periods.

## How we protect information

Information travels over encrypted connections. Our database enforces access rules so that each visitor can reach only their own records and only authorized staff can see submissions. IP addresses in click records are hashed before they're stored. No method of transmission or storage is completely secure, but we work to protect your information and to limit what we collect in the first place.

## Your privacy rights

We honor the following requests from every reader, wherever you live:

- **Access:** ask what personal information we hold about you and get a copy.
- **Correction:** ask us to fix information that's inaccurate.
- **Deletion:** ask us to delete your information, including your reviews.
- **Portability:** ask for a copy of your information in a commonly used format.
- **Withdraw consent:** unsubscribe from emails or withdraw any other consent at any time.
- **Opt out of sale or sharing:** we don't sell or share personal information, and we treat a Global Privacy Control signal as an opt-out request.

### United States

Residents of California (CCPA, as amended by the CPRA) and of other states with comprehensive privacy laws, such as Colorado, Connecticut, Oregon, Texas, Utah and Virginia, may have these rights by law. You can use an authorized agent to make a request for you. We won't discriminate against you for exercising your rights. If we decline your request, you can ask us to reconsider by replying to our decision, and you may contact your state attorney general.

### Canada

Under the Personal Information Protection and Electronic Documents Act (PIPEDA) and provincial privacy laws, including Québec's Act respecting the protection of personal information in the private sector (as amended by Law 25), you can access and correct your personal information and withdraw consent. Québec residents may also ask for their information in a structured, commonly used technological format. If you're not satisfied with our response, you can contact the Office of the Privacy Commissioner of Canada or, in Québec, the Commission d'accès à l'information.

### How to make a request

Email **${email}** with the subject "Privacy request" and tell us what you'd like us to do. We'll confirm your request through the email address associated with your information, and respond within 30 days. If we need longer and the law allows it, we'll tell you why and when to expect our answer.

## Cookies and Global Privacy Control

We use only the cookies and browser storage needed to run the site and remember your choices. We honor the Global Privacy Control (GPC) signal automatically. See our [Cookie Policy](/cookies) for the full list and how to manage your preferences.

## Emails

We send our newsletter only to people who have given express consent. Every marketing email identifies ${site.name}, includes our postal mailing address and contains a working unsubscribe link, as the US CAN-SPAM Act and Canada's Anti-Spam Legislation (CASL) require. We process unsubscribe requests within 10 business days. Service emails, such as the sign-in link for writing a review, are sent only when you ask for them.

## International data transfers

Our database is hosted in the United States. Information may also be accessed from other countries by us and our service providers. If you're in Canada, your information may be stored and processed outside Canada and may be accessible to courts and authorities there under local law.

## Children

${site.name} is written for business audiences and isn't directed to children under 16. We don't knowingly collect personal information from children. If you believe a child has given us personal information, contact us and we'll delete it.

## Links to other websites

Our pages link to vendor websites and other sites we don't control. Their privacy practices are governed by their own policies.

## Changes to this policy

We'll post any changes on this page and update the "Last updated" date. If we make a material change, such as starting to use analytics or advertising cookies, we'll highlight it on the site before it takes effect and, where the law requires, ask for your consent.

## Contact us

- **Owner and privacy contact:** ${owner}, ${site.name}
- **Email:** ${email}
`;

/* ------------------------------------------------------------------ */

export const termsOfUse = `
## Agreement to these terms

These Terms of Use govern your use of ${site.name} (${site.domain}), owned and operated by ${owner} ("${site.name}", "we", "us"). By using the site, you agree to these terms and to our [Privacy Policy](/privacy). If you don't agree, please don't use the site.

## Who can use the site

The site is for people researching software for a business. You must be at least 18 years old to subscribe to our newsletter or submit a review.

## Information, not professional advice

Our reviews, scores, rankings, cost estimates and guides are general information to help you research software. They are **not** financial, accounting, tax, legal or professional advice, and they don't take your specific circumstances into account. Before you buy, confirm pricing, features, contract terms and suitability directly with the vendor and, where appropriate, a qualified professional.

## Accuracy and pricing

We check facts and prices against vendors' own published information and show the date we last checked them. Software changes often, so prices, plans, features and availability may differ from what we show. Estimates are labeled as estimates. If you spot an error, please [let us know](/contact) and we'll correct it.

## Our independence and affiliate links

Some links on the site are affiliate links: if you click one and then buy, sign up or request a demo, the vendor may pay us a commission at no extra cost to you. Commissions never affect our scores or rankings. Read [How we make money](/how-we-make-money) for details.

## Vendor websites and offers

When you leave ${site.name} for a vendor's website, your relationship is with that vendor, under its own terms and privacy policy. We aren't a party to any purchase or contract you make with a vendor and aren't responsible for its products, services, prices or support.

## Reviews and other submissions

If you submit a review, message, correction or other content ("submissions"), you confirm that:

- it's based on your own genuine experience and is truthful;
- you don't work for, and aren't paid by, the vendor or a competitor, unless you clearly disclose it;
- you've disclosed any incentive you received for writing it;
- it doesn't infringe anyone's rights or include anyone else's personal information; and
- it follows our [Review Guidelines](/review-guidelines).

You keep ownership of your submissions. You grant ${site.name} a worldwide, non-exclusive, royalty-free license to host, display, reproduce, edit for length or formatting (without changing your meaning or ratings), and publish them on the site and in related materials. You can ask us to remove your review at any time.

We moderate every review before it's published and may decline, unpublish or remove any submission that breaks these terms or our guidelines. We don't remove reviews because they're negative.

## Accounts

To write a review, you sign in with a one-time link sent to your email address. Keep access to your email secure, and tell us promptly if you think someone else has used your sign-in.

## Acceptable use

You agree not to:

- submit fake, paid, copied or misleading reviews, or reviews about a product you haven't used;
- impersonate any person or company, or misrepresent your affiliation;
- copy, scrape or republish our content in bulk, or use it to build a competing database, without our written permission;
- interfere with the site's security or operation, or try to access data that isn't yours;
- use the site for any unlawful purpose.

## Intellectual property

The site's content, including text, scores, methodology, data compilations, charts, design and the ${site.name} name and logo, is owned by ${site.name} or its licensors and protected by copyright and other laws. You may view and share links to our pages and quote brief excerpts with attribution. Product names, logos and trademarks belong to their respective owners and are used only to identify their products; their use doesn't imply endorsement.

## Copyright concerns

If you believe content on the site infringes your copyright, email ${email} with: the work you believe was copied, where it appears on our site, your contact details, and a statement that you have a good-faith belief the use isn't authorized and that your notice is accurate. We'll review it and respond promptly.

## Disclaimers

The site is provided "as is" and "as available". To the fullest extent permitted by law, we make no warranties of any kind, express or implied, including warranties of accuracy, completeness, merchantability, fitness for a particular purpose and non-infringement. We don't guarantee that the site will be uninterrupted or error-free.

## Limitation of liability

To the fullest extent permitted by law, ${site.name} and its owner won't be liable for any indirect, incidental, special, consequential or punitive damages, or for any loss of profits, revenue, data or business opportunities, arising from your use of the site or your reliance on its content, including any purchase you make from a vendor. Our total liability for any claim relating to the site is limited to US $100.

Some jurisdictions don't allow certain limitations of liability, so some of these limits may not apply to you.

## Indemnity

You agree to indemnify and hold ${site.name} and its owner harmless from claims arising from your submissions or your breach of these terms.

## Suspension and termination

We may suspend or end your access to features such as reviews, or remove your submissions, if you break these terms. You can stop using the site at any time.

## Changes to these terms

We may update these terms. We'll post changes on this page and update the "Last updated" date. Continuing to use the site after a change means you accept the updated terms.

## Governing law and disputes

If you have a concern, please contact us first. Most issues can be resolved quickly and informally. Nothing in these terms limits any rights you have under the consumer protection laws of your state, province or country that can't be waived by contract.

## General

If any part of these terms is found unenforceable, the rest stays in effect. Our failure to enforce a term isn't a waiver of it. These terms, with the policies they refer to, are the entire agreement between you and ${site.name} about the site.

## Contact us

- **Owner:** ${owner}, ${site.name}
- **Email:** ${email}
`;

/* ------------------------------------------------------------------ */

export const cookiePolicy = `
## What cookies are

Cookies are small text files a website stores in your browser. Browser storage (such as local storage) works in a similar way. We use both only to make the site work and to remember your choices.

## Cookies and storage we use

${site.name} doesn't use third-party analytics or advertising cookies, and doesn't place tracking pixels from advertisers.

| Name | What it does | Type | How long it lasts |
|---|---|---|---|
| sv_market | Remembers whether you see US or Canadian pricing | Strictly necessary (cookie) | 1 year |
| sv_market_set | Remembers that you chose a market yourself | Strictly necessary (cookie) | 1 year |
| sb-…-auth-token and related sb- cookies | Keep you signed in after you confirm your email to write a review | Strictly necessary (cookie, only if you sign in) | Until you sign out, up to 400 days |
| sv_consent_v1 | Stores your cookie choices | Strictly necessary (local storage) | Until you change your choices or clear your browser |
| sv_compare_v1 | Remembers the products you're comparing | Functional (local storage) | Until you clear it or your browser |
| sv_saved_v1 | Remembers the products you've saved | Functional (local storage) | Until you clear it or your browser |
| sv_ca_banner_dismissed | Remembers that you closed the Canada notice | Functional (local storage) | Until you clear your browser |

## Analytics and marketing

Our cookie settings include analytics and marketing options, but we don't currently run any analytics or marketing tools. If we add one, it will load only after you agree, we'll list it in the table above, and we'll update our [Privacy Policy](/privacy) first.

## Vendor and affiliate websites

When you click through to a vendor, that vendor or its affiliate network may set cookies on its own website, for example to credit ${site.name} with a referral. Those cookies are governed by the vendor's or network's own policy.

## Your choices

- Open **Cookie preferences** in the site footer at any time to review or change your choices.
- If you're visiting from Canada, optional cookies stay off unless you turn them on.
- We honor the **Global Privacy Control** signal automatically as an opt-out.
- You can also block or delete cookies and stored data in your browser settings. If you block strictly necessary cookies, parts of the site, such as your market setting and review sign-in, won't work.

## Questions

Email **${email}**.
`;

/* ------------------------------------------------------------------ */

export const accessibilityStatement = `
## Our commitment

${site.name} wants every business owner, finance professional and buyer to be able to use our reviews, comparisons and tools. We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA, and we treat accessibility as part of how we build every page.

## What we've done

- **Keyboard access.** Navigation, menus, tabs, filters and dialogs can be used with a keyboard, with a "skip to content" link and visible focus indicators.
- **Clear structure.** Pages use meaningful headings, landmarks and labels so screen readers can navigate them.
- **Readable design.** We design text and controls to meet AA color-contrast levels, and layouts adapt to zoom and small screens.
- **Charts with alternatives.** Interactive charts, such as our cost calculator and pricing comparisons, come with a data table or text summary of the same information.
- **Images.** Informative images have text alternatives; decorative images are hidden from assistive technology.
- **Motion.** Animations respect your system's reduced-motion setting.
- **Forms.** Fields have labels, errors are described in text, and we don't rely on color alone.

## Compatibility

The site is designed to work with current versions of major browsers (Chrome, Safari, Edge and Firefox) and with common screen readers, including VoiceOver and NVDA.

## Known limitations

- Some third-party content, such as vendor logos supplied as images, may not meet every guideline.
- Complex comparison tables can be long to navigate with a screen reader; each page also offers a summary and a full review in text.

## How we test

We assess the site ourselves against WCAG 2.2 AA using keyboard testing, screen-reader checks and automated tools, and we fix issues as we find them. This statement was last reviewed on the date shown above.

## Feedback and alternative formats

If you run into a barrier or need information in a different format, email **${email}** with the page address and a description of the problem. We aim to respond within two business days and to provide the information you need in a format that works for you.
`;

/* ------------------------------------------------------------------ */

export const doNotSell = `
## Our position

**${site.name} does not sell your personal information, and does not share it for cross-context behavioral advertising.** We don't use third-party analytics or advertising cookies, and we don't exchange personal information with data brokers or advertisers.

## What this means for you

You don't need to do anything to stop us selling or sharing your personal information, because we don't. If our practices ever change, we'll update this page and our [Privacy Policy](/privacy) first, and we'll respect any opt-out you've already given us.

## Global Privacy Control

We automatically treat a **Global Privacy Control (GPC)** signal from your browser as a request to opt out of the sale or sharing of your personal information, and as a refusal of optional cookies.

## Affiliate links

When you click an affiliate link, the vendor or affiliate network receives a random click reference so that it can credit us with the referral. It doesn't receive your name, email address or IP address from us. Any cookies the vendor sets on its own website are governed by its own policy.

## Submit a request

You can still send us an opt-out or any other privacy request:

1. Email **${email}** with the subject "Do Not Sell or Share" or "Privacy request".
2. Or open **Cookie preferences** in the site footer and choose **Reject all**.

You can use an authorized agent to make a request for you. We won't discriminate against you for making a request, and we'll respond within the time the law requires.

## Sensitive personal information

We don't collect sensitive personal information, as defined by California law, so we don't use or disclose it.

## Learn more

Read our [Privacy Policy](/privacy) and [Cookie Policy](/cookies).
`;
