-- Reviews can now be added by staff or bulk-imported, not only submitted by signed-in users.
-- Every review keeps its provenance (source + label), shown publicly next to the review.

create table public.review_import_batches (
  id uuid primary key default gen_random_uuid(),
  created_by uuid references auth.users(id) on delete set null,
  file_name text,
  source_label text not null,
  row_count int not null default 0,
  attested boolean not null check (attested),
  created_at timestamptz not null default now()
);
create index review_import_batches_created_by_idx on public.review_import_batches (created_by);
alter table public.review_import_batches enable row level security;
create policy "staff read batches" on public.review_import_batches for select using ((select private.is_staff()));
create policy "staff insert batches" on public.review_import_batches for insert with check ((select private.is_staff()));
create policy "staff update batches" on public.review_import_batches for update using ((select private.is_staff())) with check ((select private.is_staff()));
create policy "staff delete batches" on public.review_import_batches for delete using ((select private.is_staff()));

alter table public.user_reviews alter column user_id drop not null;
alter table public.user_reviews
  add column source text not null default 'site' check (source in ('site','admin','import')),
  add column source_label text,
  add column source_url text,
  add column reviewer_name text,
  add column reviewer_title text,
  add column reviewed_at date,
  add column external_ref text,
  add column created_by uuid references auth.users(id) on delete set null,
  add column import_batch_id uuid references public.review_import_batches(id) on delete cascade,
  add constraint user_reviews_site_needs_user check (source <> 'site' or user_id is not null),
  add constraint user_reviews_offsite_needs_label check (source = 'site' or source_label is not null),
  add constraint user_reviews_title_len check (char_length(title) between 3 and 200),
  add constraint user_reviews_text_len check (char_length(pros) <= 5000 and char_length(cons) <= 5000 and char_length(coalesce(body,'')) <= 20000);

create unique index user_reviews_external_ref_uniq on public.user_reviews (source_label, external_ref) where external_ref is not null;
create index user_reviews_batch_idx on public.user_reviews (import_batch_id);
create index user_reviews_created_by_idx on public.user_reviews (created_by);
create index user_reviews_public_idx on public.user_reviews (product_slug, reviewed_at desc) where moderation = 'approved';

-- One INSERT policy: users submit their own pending site reviews; staff add any
drop policy "users submit reviews" on public.user_reviews;
create policy "insert reviews" on public.user_reviews for insert
  with check ((user_id = (select auth.uid()) and moderation = 'pending' and source = 'site') or (select private.is_staff()));
create policy "staff delete reviews" on public.user_reviews for delete using ((select private.is_staff()));
