-- Source labels are no longer collected for reviews added by staff or imported in bulk.
-- Existing labels are kept as internal data; the column stays but is optional everywhere.

alter table public.user_reviews drop constraint if exists user_reviews_offsite_needs_label;

alter table public.review_import_batches alter column source_label drop not null;

-- Duplicate protection for imports no longer depends on the source label:
-- the same reference ID can't be imported twice for the same product.
drop index if exists public.user_reviews_external_ref_uniq;
create unique index user_reviews_external_ref_uniq
  on public.user_reviews (product_slug, external_ref)
  where external_ref is not null;
