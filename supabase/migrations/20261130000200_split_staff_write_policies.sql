-- Staff "for all" policies overlapped the public SELECT policies. Reads stay in one policy per table;
-- staff get separate insert/update/delete policies.
do $$
declare
  t record;
begin
  for t in
    select * from (values
      ('categories', 'staff manage categories'),
      ('vendors', 'staff manage vendors'),
      ('products', 'staff manage products'),
      ('product_categories', 'staff manage product categories'),
      ('pricing_plans', 'staff manage pricing'),
      ('product_scores', 'staff manage scores')
    ) as v(tbl, pol)
  loop
    execute format('drop policy %I on public.%I', t.pol, t.tbl);
    execute format('create policy %I on public.%I for insert with check ((select private.is_staff()))', 'staff insert ' || t.tbl, t.tbl);
    execute format('create policy %I on public.%I for update using ((select private.is_staff())) with check ((select private.is_staff()))', 'staff update ' || t.tbl, t.tbl);
    execute format('create policy %I on public.%I for delete using ((select private.is_staff()))', 'staff delete ' || t.tbl, t.tbl);
  end loop;
end $$;

-- One UPDATE policy on user_reviews: authors edit their own pending reviews, staff moderate any
drop policy "users edit pending reviews" on public.user_reviews;
drop policy "staff moderate reviews" on public.user_reviews;
create policy "update reviews" on public.user_reviews for update
  using ((user_id = (select auth.uid()) and moderation = 'pending') or (select private.is_staff()))
  with check ((user_id = (select auth.uid()) and moderation = 'pending') or (select private.is_staff()));
