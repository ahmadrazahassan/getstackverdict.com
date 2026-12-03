-- Public "Write a review" submissions.
-- Reviewers (non-staff) can only ever create or edit their own pending, site-sourced review.
-- This trigger pins the trust fields so nobody can mark their own review verified or published,
-- even by calling the REST API directly with their session.

create or replace function private.guard_reviewer_fields()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  -- Trusted callers: staff sessions, and server-side roles with no user session (service role, SQL editor).
  -- Anonymous visitors also have no uid, but RLS blocks every write they attempt.
  if (select auth.uid()) is null or (select private.is_staff()) then
    return new;
  end if;

  new.source := 'site';
  new.source_label := null;
  new.source_url := null;
  new.external_ref := null;
  new.import_batch_id := null;
  new.verification := 'unverified';
  new.moderation := 'pending';
  new.published_at := null;
  new.created_by := (select auth.uid());
  new.user_id := (select auth.uid());
  if tg_op = 'UPDATE' then
    new.product_slug := old.product_slug;
  end if;
  return new;
end;
$$;

revoke execute on function private.guard_reviewer_fields() from public, anon, authenticated;

drop trigger if exists user_reviews_guard_reviewer on public.user_reviews;
create trigger user_reviews_guard_reviewer
  before insert or update on public.user_reviews
  for each row execute function private.guard_reviewer_fields();

-- One review per person per product
create unique index if not exists user_reviews_one_per_user_product
  on public.user_reviews (user_id, product_slug)
  where source = 'site';
