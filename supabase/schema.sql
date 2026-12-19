-- =========================================================
-- GRAMMY — database schema for Supabase
-- Run this once: Supabase dashboard → SQL Editor → New query → Run.
-- Before running, replace OWNER_EMAIL_HERE with the owner's email
-- (the same email you create under Authentication → Users).
-- =========================================================

-- ---------- tables ----------
create table if not exists public.room_status (
  room_id    text primary key,                       -- "01" … "06"
  occupied   integer not null default 0 check (occupied >= 0),
  updated_at timestamptz not null default now()
);

create table if not exists public.price_plans (
  id    text primary key,                            -- "daily-bed", "monthly-bed", …
  price numeric not null check (price >= 0)
);

create table if not exists public.site_settings (
  key   text primary key,
  value jsonb not null
);

-- ---------- security (row level security) ----------
alter table public.room_status   enable row level security;
alter table public.price_plans   enable row level security;
alter table public.site_settings enable row level security;

-- Everyone (the public website, not logged in) can READ.
create policy "public read rooms"    on public.room_status   for select to anon, authenticated using (true);
create policy "public read prices"   on public.price_plans   for select to anon, authenticated using (true);
create policy "public read settings" on public.site_settings for select to anon, authenticated using (true);

-- Only the owner, signed in with her email, can WRITE.
create policy "owner writes rooms" on public.room_status for all to authenticated
  using ((auth.jwt() ->> 'email') = 'OWNER_EMAIL_HERE')
  with check ((auth.jwt() ->> 'email') = 'OWNER_EMAIL_HERE');

create policy "owner writes prices" on public.price_plans for all to authenticated
  using ((auth.jwt() ->> 'email') = 'OWNER_EMAIL_HERE')
  with check ((auth.jwt() ->> 'email') = 'OWNER_EMAIL_HERE');

create policy "owner writes settings" on public.site_settings for all to authenticated
  using ((auth.jwt() ->> 'email') = 'OWNER_EMAIL_HERE')
  with check ((auth.jwt() ->> 'email') = 'OWNER_EMAIL_HERE');

-- ---------- starting values (same as js/config.js demo values) ----------
insert into public.room_status (room_id, occupied) values
  ('01', 4), ('02', 0), ('03', 3), ('04', 3), ('05', 4), ('06', 2)
on conflict (room_id) do nothing;

insert into public.price_plans (id, price) values
  ('daily-bed', 15), ('monthly-bed', 250), ('daily-private', 50), ('monthly-private', 800)
on conflict (id) do nothing;

insert into public.site_settings (key, value) values
  ('showPrivateRooms', 'false'::jsonb)
on conflict (key) do nothing;
