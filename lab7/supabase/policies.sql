alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;

revoke all on public.profiles, public.products, public.orders from anon, authenticated;
grant usage on schema public to authenticated;
grant select on public.profiles, public.products, public.orders to authenticated;
grant update (username, phone) on public.profiles to authenticated;
grant insert (items, total, phone, address) on public.orders to authenticated;

drop policy if exists profile_read_own on public.profiles;
create policy profile_read_own on public.profiles for select to authenticated
using ((select auth.uid()) = id);
drop policy if exists profile_update_own on public.profiles;
create policy profile_update_own on public.profiles for update to authenticated
using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists catalog_read on public.products;
create policy catalog_read on public.products for select to authenticated using (true);

drop policy if exists order_read_own on public.orders;
create policy order_read_own on public.orders for select to authenticated
using ((select auth.uid()) = user_id);
drop policy if exists order_insert_own on public.orders;
create policy order_insert_own on public.orders for insert to authenticated
with check ((select auth.uid()) = user_id);
