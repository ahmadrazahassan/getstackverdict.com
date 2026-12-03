import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ShieldCheck } from "@/components/icons";
import { getCategories, getComparisons, searchIndex } from "@/lib/data";
import type { CategoryGroup } from "@/lib/types";
import { MarketSwitcher } from "./market-switcher";
import { MegaMenu, type MenuGroup } from "./mega-menu";
import { MobileNav } from "./mobile-nav";
import { NavLink } from "./nav-link";
import { SearchPalette } from "./search-palette";
import { CountryFlag } from "@/components/brand/country-flag";

const groupLabels: Record<CategoryGroup, string> = {
  finance: "Finance & accounting",
  people: "People & payroll",
  operations: "Operations & ERP",
  industry: "Industries",
};

function menuGroups(): MenuGroup[] {
  const order: CategoryGroup[] = ["finance", "people", "operations", "industry"];
  const cats = getCategories();
  return order
    .map((g) => ({
      label: groupLabels[g],
      items: cats.filter((c) => c.group === g).map((c) => ({ name: c.name, href: `/${c.slug}`, description: c.description, icon: c.icon })),
    }))
    .filter((g) => g.items.length > 0)
    // three columns: merge operations into the finance column for balance
    .reduce<MenuGroup[]>((acc, g) => {
      if (g.label === groupLabels.operations && acc[0]) {
        acc[0] = { label: "Finance, accounting & ERP", items: [...acc[0].items, ...g.items] };
        return acc;
      }
      acc.push(g);
      return acc;
    }, []);
}

const utilityLinks = [
  { href: "/write-a-review", label: "Write a review" },
  { href: "/methodology", label: "How we rate" },
  { href: "/how-we-make-money", label: "How we make money" },
  { href: "/for-vendors", label: "For vendors" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const groups = menuGroups();
  const index = searchIndex();
  const comps = getComparisons().map((c) => ({ title: c.title, href: `/compare/${c.slug}` }));
  const categoryPaths = ["/categories", "/reviews", ...getCategories().map((c) => `/${c.slug}`)];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[80] focus:rounded-md focus:bg-white focus:px-3 focus:py-2 focus:font-ui focus:text-[14px] focus:font-semibold focus:text-ink-900 focus:shadow-lg"
      >
        Skip to content
      </a>

      {/* Utility bar: trust statement, company links, market */}
      <div className="relative z-[55] hidden bg-ink-900 text-white md:block">
        <div className="container-site flex h-9 items-center justify-between gap-6 font-ui text-[12.5px]">
          <p className="inline-flex min-w-0 items-center gap-2 text-white/70">
            <ShieldCheck size={14} weight="fill" className="shrink-0 text-green-400" aria-hidden />
            <span className="truncate">
              Independent reviews for <CountryFlag code="US" height={10} className="mr-1 -translate-y-px align-middle" />
              US &amp; <CountryFlag code="CA" height={10} className="mr-1 -translate-y-px align-middle" />
              Canadian businesses <span className="text-white/35">·</span> Rankings are never for sale
            </span>
          </p>
          <nav aria-label="Company" className="flex shrink-0 items-center gap-5">
            {utilityLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hidden text-white/70 transition-colors hover:text-white lg:inline">
                {l.label}
              </Link>
            ))}
            <span aria-hidden className="hidden h-3.5 w-px bg-white/20 lg:block" />
            <MarketSwitcher tone="dark" placement="down" />
          </nav>
        </div>
      </div>

      {/* Main bar */}
      {/* Solid background on purpose: backdrop-filter would make the header the containing block for the fixed mobile menu and search dialog. */}
      <header className="sticky top-0 z-50 border-b border-border bg-white">
        <div className="container-site flex h-16 items-center gap-4 lg:h-[72px] lg:gap-5 xl:gap-6">
          <Link href="/" className="shrink-0 rounded-sm" aria-label="GetStackVerdict home">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden self-stretch lg:flex xl:ml-6">
            <MegaMenu groups={groups} comparisons={comps} activePrefixes={categoryPaths} />
            <NavLink href="/compare">Compare</NavLink>
            <NavLink href="/guides">Guides</NavLink>
            <NavLink href="/ca/accounting-software" match={["/ca"]}>
              <span className="inline-flex items-center gap-1.5">
                <CountryFlag code="CA" height={11} />
                Canada
              </span>
            </NavLink>
          </nav>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <div className="hidden md:block md:w-[300px] lg:w-[150px] xl:w-[264px]">
              <SearchPalette index={index} />
            </div>
            <span aria-hidden className="hidden h-6 w-px bg-border lg:block" />
            <Link href="/shortlist" className="btn btn-primary btn-sm hidden sm:inline-flex">
              <span>Get my shortlist</span>
            </Link>
            <div className="md:hidden">
              <SearchPalette index={index} variant="icon" />
            </div>
            <div className="lg:hidden">
              <MobileNav groups={groups} />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
