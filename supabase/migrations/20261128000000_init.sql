-- StackVerdict initial schema
-- Catalog tables mirror lib/types.ts so the admin CMS can take over from the seed files.
-- Dynamic tables (clicks, conversions, newsletter, shortlist, user reviews) are live from day one.

create extension if not exists pgcrypto;
create extension if not exists pg_trgm;

-- ---------- helpers ----------
create or replace function public.set_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------- reference ----------
create table public.markets (
  code text primary key check (code in ('US','CA')),
  currency text not null check (currency in ('USD','CAD')),
  locale text not null,
  name text not null
);
insert into public.markets values ('US','USD','en-US','United States'), ('CA','CAD','en-CA','Canada');

-- ---------- profiles & roles ----------
create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  job_title text,
  company_size text,
  industry text,
  country text check (country in ('US','CA')),
  region text,
  role text not null default 'user' check (role in ('user','editor','admin')),
  linkedin_verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger profiles_updated before update on public.profiles for each row execute function public.set_updated_at();

create or replace function public.is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where user_id = auth.uid() and role in ('editor','admin'));
$$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (user_id, display_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name', null));
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- ---------- catalog ----------
create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  short_name text not null,
  "group" text not null check ("group" in ('finance','people','operations','industry')),
  icon text,
  description text,
  intro text,
  seo_title text,
  seo_description text,
  buyers_guide_md text,
  status text not null default 'draft' check (status in ('draft','published','archived')),
  sort int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger categories_updated before update on public.categories for each row execute function public.set_updated_at();

create table public.vendors (
  id uuid primary key default gen_random_uuid(),
  name text unique not null,
  website text,
  hq text,
  founded_year int,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  vendor_id uuid references public.vendors(id),
  name text not null,
  tagline text,
  about text,
  best_for text,
  company_size text,
  website_url text,
  logo_path text,
  markets text[] not null default '{US}',
  french_ui boolean not null default false,
  deployment text[] not null default '{cloud}',
  free_trial boolean not null default false,
  free_version boolean not null default false,
  demo_available boolean not null default false,
  pricing_model text,
  pricing_status text not null default 'pending' check (pricing_status in ('checked','quote','pending')),
  verdict text,
  our_take text,
  pros text[] not null default '{}',
  cons text[] not null default '{}',
  who_for text[] not null default '{}',
  who_skip text[] not null default '{}',
  review_body_md text,
  testing_method text not null default 'research' check (testing_method in ('research','guided_demo','hands_on')),
  status text not null default 'draft' check (status in ('draft','published','archived')),
  last_tested_at date,
  last_verified_at date,
  search tsvector generated always as (
    setweight(to_tsvector('english', coalesce(name,'')), 'A') ||
    setweight(to_tsvector('english', coalesce(tagline,'')), 'B') ||
    setweight(to_tsvector('english', coalesce(about,'')), 'C')
  ) stored,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger products_updated before update on public.products for each row execute function public.set_updated_at();
create index products_search_idx on public.products using gin (search);
create index products_name_trgm_idx on public.products using gin (name gin_trgm_ops);

create table public.product_categories (
  product_id uuid not null references public.products(id) on delete cascade,
  category_id uuid not null references public.categories(id) on delete cascade,
  is_primary boolean not null default false,
  primary key (product_id, category_id)
);

create table public.pricing_plans (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  market_code text not null references public.markets(code),
  name text not null,
  amount numeric(10,2),
  per_person numeric(10,2),
  currency text not null check (currency in ('USD','CAD')),
  unit text not null check (unit in ('month','user_month','base_plus_person','year','quote')),
  billing text check (billing in ('monthly','annual')),
  highlights text[] not null default '{}',
  sort int not null default 0,
  verified_at date,
  source_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index pricing_plans_product_market_idx on public.pricing_plans (product_id, market_code);

create table public.pricing_plan_history (
  id uuid primary key default gen_random_uuid(),
  plan_id uuid not null references public.pricing_plans(id) on delete cascade,
  amount numeric(10,2),
  per_person numeric(10,2),
  currency text not null,
  recorded_at timestamptz not null default now()
);

create table public.product_scores (
  product_id uuid not null references public.products(id) on delete cascade,
  criterion text not null check (criterion in ('functionality','ease_of_use','value','implementation','support','integrations','scalability','security','na_fit')),
  score int not null check (score between 0 and 100),
  rationale text,
  methodology_version text not null default '1.0',
  primary key (product_id, criterion)
);

-- ---------- monetization ----------
create table public.affiliate_programs (
  id uuid primary key default gen_random_uuid(),
  network text not null check (network in ('impact','partnerstack','cj','awin','direct')),
  name text not null,
  terms_url text,
  cookie_days int,
  payout_notes text,
  restrictions jsonb not null default '{}',
  contact text,
  created_at timestamptz not null default now()
);
insert into public.affiliate_programs (network, name, terms_url, payout_notes, contact)
values ('impact', 'Sage Software Inc North America (USA & Canada)', 'https://www.sage.com/en-us/support/affiliate-program/',
        'Commission on Sage Intacct sign-ups (US). CA program also covers small business products: confirm in Impact. Strategic tier at 50+ qualified actions/month.',
        'affiliates@sage.com');

create table public.affiliate_links (
  id uuid primary key default gen_random_uuid(),
  product_slug text not null,
  program_id uuid references public.affiliate_programs(id),
  market_code text not null references public.markets(code),
  cta_kind text not null default 'visit' check (cta_kind in ('visit','demo','pricing','trial')),
  tracking_url text not null,
  subid_param text not null default 'subId1',
  is_active boolean not null default false,
  priority int not null default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  unique (product_slug, market_code, cta_kind)
);

create table public.outbound_clicks (
  id uuid primary key default gen_random_uuid(),
  product_slug text not null,
  link_id uuid references public.affiliate_links(id),
  is_affiliate boolean not null default false,
  page_path text,
  placement text,
  market_code text,
  geo_country text,
  geo_region text,
  device text,
  referrer_host text,
  ip_hash text,
  is_bot boolean not null default false,
  created_at timestamptz not null default now()
);
create index outbound_clicks_product_idx on public.outbound_clicks (product_slug, created_at desc);

create table public.conversions (
  id uuid primary key default gen_random_uuid(),
  click_id uuid references public.outbound_clicks(id),
  network text not null,
  action_id text unique,
  event_type text,
  amount numeric(12,2),
  currency text,
  status text,
  occurred_at timestamptz,
  raw jsonb,
  created_at timestamptz not null default now()
);

-- ---------- growth ----------
create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  market_code text,
  consent_type text not null check (consent_type in ('express','implied')),
  consent_text text not null,
  consent_at timestamptz not null default now(),
  source_path text,
  confirmed_at timestamptz,
  unsubscribed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.shortlist_submissions (
  id uuid primary key default gen_random_uuid(),
  answers jsonb not null,
  market_code text,
  recommended text[] not null default '{}',
  email text,
  consent jsonb,
  created_at timestamptz not null default now()
);

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  topic text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- ---------- user reviews ----------
create table public.user_reviews (
  id uuid primary key default gen_random_uuid(),
  product_slug text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  role_in_purchase text,
  company_size text,
  industry text,
  country text check (country in ('US','CA')),
  region text,
  usage_duration text,
  ratings jsonb not null,
  overall numeric(2,1) not null check (overall between 1 and 5),
  likelihood_to_recommend int check (likelihood_to_recommend between 0 and 10),
  title text not null,
  pros text not null,
  cons text not null,
  body text,
  switched_from text,
  verification text not null default 'unverified' check (verification in ('unverified','work_email','linkedin','evidence')),
  moderation text not null default 'pending' check (moderation in ('pending','approved','rejected')),
  incentive_disclosed boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger user_reviews_updated before update on public.user_reviews for each row execute function public.set_updated_at();

create table public.saved_products (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_slug text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, product_slug)
);

create table public.audit_log (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  action text not null,
  table_name text not null,
  row_id text,
  diff jsonb,
  created_at timestamptz not null default now()
);

-- ---------- RLS ----------
alter table public.markets enable row level security;
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.vendors enable row level security;
alter table public.products enable row level security;
alter table public.product_categories enable row level security;
alter table public.pricing_plans enable row level security;
alter table public.pricing_plan_history enable row level security;
alter table public.product_scores enable row level security;
alter table public.affiliate_programs enable row level security;
alter table public.affiliate_links enable row level security;
alter table public.outbound_clicks enable row level security;
alter table public.conversions enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.shortlist_submissions enable row level security;
alter table public.contact_messages enable row level security;
alter table public.user_reviews enable row level security;
alter table public.saved_products enable row level security;
alter table public.audit_log enable row level security;

-- Public read of published catalog
create policy "markets readable" on public.markets for select using (true);
create policy "published categories readable" on public.categories for select using (status = 'published' or (select public.is_staff()));
create policy "vendors readable" on public.vendors for select using (true);
create policy "published products readable" on public.products for select using (status = 'published' or (select public.is_staff()));
create policy "product categories readable" on public.product_categories for select using (true);
create policy "pricing readable" on public.pricing_plans for select using (true);
create policy "scores readable" on public.product_scores for select using (true);

-- Staff write access to catalog
create policy "staff manage categories" on public.categories for all using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff manage vendors" on public.vendors for all using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff manage products" on public.products for all using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff manage product categories" on public.product_categories for all using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff manage pricing" on public.pricing_plans for all using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff manage pricing history" on public.pricing_plan_history for all using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff manage scores" on public.product_scores for all using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff manage programs" on public.affiliate_programs for all using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff manage links" on public.affiliate_links for all using ((select public.is_staff())) with check ((select public.is_staff()));
create policy "staff read clicks" on public.outbound_clicks for select using ((select public.is_staff()));
create policy "staff read conversions" on public.conversions for select using ((select public.is_staff()));
create policy "staff read subscribers" on public.newsletter_subscribers for select using ((select public.is_staff()));
create policy "staff read shortlists" on public.shortlist_submissions for select using ((select public.is_staff()));
create policy "staff read contact" on public.contact_messages for select using ((select public.is_staff()));
create policy "staff read audit" on public.audit_log for select using ((select public.is_staff()));

-- Profiles: users see and edit their own (role changes are staff-only via service key)
create policy "own profile read" on public.profiles for select using (user_id = (select auth.uid()) or (select public.is_staff()));
create policy "own profile update" on public.profiles for update using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()) and role = (select role from public.profiles where user_id = (select auth.uid())));

-- User reviews: approved ones are public; authors manage their own pending reviews; staff moderate
create policy "approved reviews readable" on public.user_reviews for select using (moderation = 'approved' or user_id = (select auth.uid()) or (select public.is_staff()));
create policy "users submit reviews" on public.user_reviews for insert with check (user_id = (select auth.uid()) and moderation = 'pending');
create policy "users edit pending reviews" on public.user_reviews for update using (user_id = (select auth.uid()) and moderation = 'pending') with check (user_id = (select auth.uid()) and moderation = 'pending');
create policy "staff moderate reviews" on public.user_reviews for update using ((select public.is_staff())) with check ((select public.is_staff()));

-- Saved products: own rows only
create policy "own saved read" on public.saved_products for select using (user_id = (select auth.uid()));
create policy "own saved insert" on public.saved_products for insert with check (user_id = (select auth.uid()));
create policy "own saved delete" on public.saved_products for delete using (user_id = (select auth.uid()));

-- Note: clicks, conversions, newsletter, shortlist and contact rows are inserted server-side
-- with the secret key (bypasses RLS). There are intentionally no public insert policies.

-- ---------- indexes for foreign keys and lookups ----------
create index products_vendor_idx on public.products (vendor_id);
create index product_categories_category_idx on public.product_categories (category_id);
create index pricing_plan_history_plan_idx on public.pricing_plan_history (plan_id);
create index affiliate_links_program_idx on public.affiliate_links (program_id);
create index affiliate_links_market_idx on public.affiliate_links (market_code);
create index pricing_plans_market_idx on public.pricing_plans (market_code);
create index outbound_clicks_link_idx on public.outbound_clicks (link_id);
create index outbound_clicks_created_idx on public.outbound_clicks (created_at desc);
create index conversions_click_idx on public.conversions (click_id);
create index user_reviews_user_idx on public.user_reviews (user_id);
create index user_reviews_product_idx on public.user_reviews (product_slug, moderation);
create index contact_messages_created_idx on public.contact_messages (created_at desc);
create index shortlist_submissions_created_idx on public.shortlist_submissions (created_at desc);
