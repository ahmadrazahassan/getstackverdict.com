import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ArrowRight, ShieldCheck } from "@/components/icons";
import { getCategories } from "@/lib/data";
import { site } from "@/lib/site";
import { CookiePreferencesLink } from "./cookie-consent";
import { MarketSwitcher } from "./market-switcher";
import { CountryFlag } from "@/components/brand/country-flag";

const resources = [
  { href: "/guides", label: "Guides" },
  { href: "/sage", label: "Sage software guide" },
  { href: "/compare", label: "Compare software" },
  { href: "/ca/accounting-software", label: "Canada" },
  { href: "/shortlist", label: "Get my shortlist" },
  { href: "/write-a-review", label: "Write a review" },
];

const company = [
  { href: "/about", label: "About" },
  { href: "/methodology", label: "How we rate" },
  { href: "/editorial-policy", label: "Editorial policy" },
  { href: "/review-guidelines", label: "Review guidelines" },
  { href: "/how-we-make-money", label: "How we make money" },
  { href: "/for-vendors", label: "For vendors" },
  { href: "/contact", label: "Contact" },
];

const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/cookies", label: "Cookies" },
  { href: "/accessibility", label: "Accessibility" },
  { href: "/do-not-sell-or-share", label: "Do Not Sell or Share My Personal Information" },
];

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="font-ui text-[13px] font-medium text-white">{title}</p>
      <ul className="mt-4 space-y-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-flex items-center gap-2 font-ui text-[14px] text-white/55 transition-colors duration-200 hover:text-white">
              {l.href.startsWith("/ca/") ? <CountryFlag code="CA" height={11} /> : null}
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Minimal footer: brand, three short link columns, one quiet legal line and an oversized wordmark. */
export function Footer() {
  const software = getCategories().map((c) => ({ href: `/${c.slug}`, label: c.shortName }));

  return (
    <footer className="relative mt-auto overflow-hidden bg-ink-900 text-white">
      <div className="container-site pt-16 md:pt-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <div className="max-w-[340px]">
            <Link href="/" aria-label="GetStackVerdict home" className="inline-block rounded-sm">
              <Logo onDark />
            </Link>
            <p className="mt-5 font-body text-[15px] leading-6 text-white/55">Independent, research-driven software reviews for <CountryFlag code="US" height={10} className="mr-1 -translate-y-px align-middle" />
              US and <CountryFlag code="CA" height={10} className="mr-1 -translate-y-px align-middle" />
              Canadian businesses.
            </p>
            <p className="mt-4 flex items-center gap-1.5 font-ui text-[13px] text-white/45">
              <ShieldCheck size={14} weight="fill" className="text-green-400" aria-hidden /> Rankings are never for sale
            </p>
            <Link href="/#newsletter" className="group mt-6 inline-flex items-center gap-2 font-ui text-[14px] font-medium text-white">
              Get the monthly briefing
              <ArrowRight size={15} className="text-green-400 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            <Column title="Software" links={software} />
            <Column title="Resources" links={resources} />
            <Column title="Company" links={company} />
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-5 border-t border-white/10 pt-6 md:mt-20 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-5 gap-y-2 font-ui text-[13px] text-white/45">
            <span>
              © {site.editorialYear} {site.name}
            </span>
            {legal.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-x-5 font-ui text-[13px] text-white/45">
            <CookiePreferencesLink />
            <MarketSwitcher tone="dark" />
          </div>
        </div>
        <p className="mt-4 max-w-[760px] font-ui text-[12px] leading-[18px] text-white/30">
          {site.disclosureShort} Vendor names and trademarks belong to their owners and are used only to identify products.
        </p>
      </div>

      {/* Oversized wordmark: decorative, fades into the page edge */}
      <div aria-hidden className="pointer-events-none mt-10 select-none md:mt-14">
        <div className="container-site">
          <p className="translate-y-[18%] bg-gradient-to-b from-white/[0.13] to-white/0 bg-clip-text font-display text-[clamp(44px,10.6vw,144px)] leading-[0.8] font-semibold tracking-[-0.055em] whitespace-nowrap text-transparent">
            {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
