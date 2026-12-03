# Search Console and Bing setup checklist

Do these steps after the site is live on getstackverdict.com.

## 1. Before launch (hosting settings)

1. **Set `NEXT_PUBLIC_SITE_URL=https://getstackverdict.com` in production.** This is critical: canonical URLs, the sitemap and structured data are built from this value. If it's missing, every page would point Google to `http://localhost:3000`.
2. **Set `NEXT_PUBLIC_SITE_DOMAIN=getstackverdict.com`.**
3. **Make the host the site redirects to match `NEXT_PUBLIC_SITE_URL`.**
   - **Status on December 3, 2026: this doesn't match yet.**
     - Canonicals, the sitemap and robots.txt all use `https://getstackverdict.com`.
     - Vercel sends `getstackverdict.com` to `www.getstackverdict.com` with a 308 redirect.
     - The result: every URL you hand Google redirects, and Search Console will report the pages as "Page with redirect".
   - **Fix (recommended):**
     1. In Vercel, open Settings → Domains.
     2. Set `getstackverdict.com` to serve the project, with no redirect.
     3. Set `www.getstackverdict.com` to redirect to `getstackverdict.com` with a 308.
     4. This needs no redeploy.
   - **Fix (alternative):** set `NEXT_PUBLIC_SITE_URL=https://www.getstackverdict.com` and redeploy.
4. **Check that `http://` redirects to `https://`.** Vercel does this automatically.
5. **Open these URLs and confirm they load:**
   - https://getstackverdict.com/robots.txt: the `Sitemap:` line must show the live domain.
   - https://getstackverdict.com/sitemap.xml: every `<loc>` must use the live domain.

## 2. Verify the site in Google Search Console

1. Go to **search.google.com/search-console** and sign in with the Google account you'll keep long term.
2. Click **Add property** and choose **Domain**, then enter `getstackverdict.com`. A Domain property covers www and non-www, http and https.
3. Google shows a **TXT record**. Add it in your domain registrar's DNS settings, wait a few minutes, then click **Verify**.

**Alternative (URL-prefix property):**

1. Choose **URL prefix**, enter `https://getstackverdict.com/` and pick the **HTML tag** method.
2. Copy only the `content="…"` value into a hosting environment variable named **`GOOGLE_SITE_VERIFICATION`**.
3. Redeploy, then click **Verify**. The site already prints this tag when the variable is set.

## 3. Submit the sitemap

- Go to **Sitemaps**, enter `sitemap.xml` and click **Submit**.
- The status should change to **Success**, with about 193 discovered URLs (more as content is added).

## 4. Request indexing for the 20 most important pages

Use **URL Inspection**: paste each URL, then click **Request indexing**. Google limits requests per day, so spread these over 2–3 days.

1. https://getstackverdict.com/
2. /sage
3. /reviews/sage-intacct
4. /guides/sage-intacct-pricing
5. /reviews/sage-50
6. /guides/sage-50-pricing
7. /compare/netsuite-vs-sage-intacct
8. /compare/quickbooks-online-vs-sage-intacct
9. /reviews/sage-intacct-construction
10. /construction-accounting-software
11. /accounting-software
12. /erp-software
13. /nonprofit-accounting-software
14. /reviews/sage-100-contractor
15. /reviews/sage-300-cre
16. /reviews/sage-x3
17. /guides/1099-threshold-2026
18. /reviews/gusto/pricing
19. /guides/quickbooks-to-sage-intacct-migration
20. /guides/sage-intacct-implementation-guide

## 5. Bing Webmaster Tools (also feeds DuckDuckGo and Yahoo)

1. Go to **bing.com/webmasters** and sign in.
2. Choose **Import from Google Search Console**. That's the fastest route, and it brings your verified site and sitemap across.
3. Or verify with the meta tag: set **`BING_SITE_VERIFICATION`** in your hosting environment to the `content` value, redeploy, then submit `sitemap.xml`.

## 6. What to check every week

| Report | What to look for |
|---|---|
| **Pages (Indexing)** | The indexed count should climb. Read the reasons pages aren't indexed. "Discovered: currently not indexed" and "Crawled: currently not indexed" are normal for a new site, but tell me if they grow. |
| **Performance** | Impressions come first, clicks follow. Note which queries appear, their average position and CTR. Pages ranking 8–20 are our best quick wins. |
| **Core Web Vitals** | Appears once real visitors generate field data. All URLs should be "Good". |
| **Enhancements** | Breadcrumbs, Review snippets and Software apps should show "Valid" with no errors. |
| **Manual actions / Security** | Should always say "No issues detected". |

## 7. Don'ts

- Don't buy links, link packages or "guest post" bundles.
- Don't submit the site to spammy directories.
- Don't change URLs without telling me, so I can add redirects first.
