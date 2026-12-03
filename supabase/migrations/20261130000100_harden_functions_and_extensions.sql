-- Keep the staff check out of the exposed API schema; policies keep working (they reference the function by OID)
create schema if not exists private;
revoke all on schema private from public;
grant usage on schema private to anon, authenticated, service_role;
alter function public.is_staff() set schema private;
revoke execute on function private.is_staff() from public;
grant execute on function private.is_staff() to anon, authenticated, service_role;

-- Extensions belong in the extensions schema
create schema if not exists extensions;
alter extension pg_trgm set schema extensions;
