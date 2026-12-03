This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Supabase

Project: `wsjtdiuhquzlswsjdlrn`. Keys live in `.env.local` (git-ignored; see `.env.example`).

| File | Use |
| --- | --- |
| `lib/supabase/server.ts` | Server Components, Server Actions, Route Handlers. Publishable key + visitor cookies, so RLS applies. |
| `lib/supabase/client.ts` | Client Components. Publishable key only. |
| `lib/supabase/admin.ts` | Server-only secret key (bypasses RLS). Used for newsletter, contact, shortlist and click logging. |
| `lib/supabase/proxy.ts` | Refreshes signed-in sessions from `proxy.ts`; anonymous visitors are skipped. |
| `lib/supabase/database.types.ts` | Types generated from the live schema. |
| `supabase/migrations/` | Schema history, identical to what's applied in the project. |

What writes to the database today:
- Newsletter form → `newsletter_subscribers` (with consent text and timestamp)
- Contact form → `contact_messages`
- Shortlist quiz → `shortlist_submissions`
- Every outbound `/go/[slug]` click → `outbound_clicks` (IP stored only as a salted hash)

Security model: Row Level Security is on for every table. The public (publishable) key can read only published catalog data and approved reviews; private tables (subscribers, messages, clicks) can't be read or written with it. Staff access uses `profiles.role` (`editor`/`admin`) via `private.is_staff()`, which isn't exposed through the API.

After a schema change, regenerate types:

```
npx supabase gen types typescript --project-id wsjtdiuhquzlswsjdlrn > lib/supabase/database.types.ts
```
