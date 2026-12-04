-- Bliss Nail Bar database. Run once in Supabase: SQL Editor > New query > paste all > Run.
-- Safe to re-run: it only creates what is missing and replaces the policies.
--
-- Who can do what:
--   * Anyone on the website can SEND a booking request or a contact message (insert only).
--     They can never read, change or delete anything.
--   * Staff (signed-in users listed in public.staff) can read and update requests, read messages,
--     and edit the site settings.
--   * Everyone can read the site settings (business name, phone, hours...) so the site can show them.

-- ---------------------------------------------------------------- tables

create table if not exists public.appointments (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  date          date not null,
  time          text not null check (char_length(time) <= 20),
  services      text[] not null default '{}',
  service_name  text not null check (char_length(service_name) <= 1000),
  estimate      text check (char_length(estimate) <= 20),
  guests        int not null default 1 check (guests between 1 and 8),
  contact_pref  text check (contact_pref in ('call', 'text')),
  name          text not null check (char_length(name) between 1 and 120),
  phone         text not null check (char_length(phone) between 7 and 30),
  email         text not null default '' check (char_length(email) <= 200),
  notes         text check (char_length(notes) <= 2000),
  staff_note    text check (char_length(staff_note) <= 2000),
  status        text not null default 'pending'
                check (status in ('pending', 'confirmed', 'completed', 'cancelled'))
);

create table if not exists public.leads (
  id                uuid primary key default gen_random_uuid(),
  created_at        timestamptz not null default now(),
  name              text not null check (char_length(name) between 1 and 120),
  phone             text not null check (char_length(phone) between 7 and 30),
  email             text not null default '' check (char_length(email) <= 200),
  service_interest  text check (char_length(service_interest) <= 1000),
  message           text check (char_length(message) <= 4000),
  source            text not null check (source in ('booking-form', 'contact-form'))
);

-- One row per staff login. Add staff with:
--   insert into public.staff (user_id) select id from auth.users where email = 'person@example.com';
create table if not exists public.staff (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now()
);

-- A single row (id = 1) holding the branding the admin edits on the Settings page.
create table if not exists public.site_settings (
  id          int primary key default 1 check (id = 1),
  branding    jsonb not null,
  updated_at  timestamptz not null default now()
);

create index if not exists appointments_date_idx on public.appointments (date);
create index if not exists appointments_status_idx on public.appointments (status);
create index if not exists leads_created_idx on public.leads (created_at desc);

-- ---------------------------------------------------------------- staff check

create or replace function public.is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.staff where user_id = auth.uid());
$$;

revoke all on function public.is_staff() from public;
grant execute on function public.is_staff() to anon, authenticated;

-- ---------------------------------------------------------------- row level security

alter table public.appointments  enable row level security;
alter table public.leads         enable row level security;
alter table public.staff         enable row level security;
alter table public.site_settings enable row level security;

-- appointments
drop policy if exists "public can send requests" on public.appointments;
create policy "public can send requests" on public.appointments
  for insert to anon, authenticated
  with check (status = 'pending' and staff_note is null);

drop policy if exists "staff read requests" on public.appointments;
create policy "staff read requests" on public.appointments
  for select to authenticated using (public.is_staff());

drop policy if exists "staff update requests" on public.appointments;
create policy "staff update requests" on public.appointments
  for update to authenticated using (public.is_staff()) with check (public.is_staff());

drop policy if exists "staff delete requests" on public.appointments;
create policy "staff delete requests" on public.appointments
  for delete to authenticated using (public.is_staff());

-- leads (contact messages + a copy of each booking's contact details)
drop policy if exists "public can send messages" on public.leads;
create policy "public can send messages" on public.leads
  for insert to anon, authenticated with check (true);

drop policy if exists "staff read messages" on public.leads;
create policy "staff read messages" on public.leads
  for select to authenticated using (public.is_staff());

drop policy if exists "staff delete messages" on public.leads;
create policy "staff delete messages" on public.leads
  for delete to authenticated using (public.is_staff());

-- staff: a signed-in user may only see their own staff row; nobody edits it from the website
drop policy if exists "see own staff row" on public.staff;
create policy "see own staff row" on public.staff
  for select to authenticated using (user_id = auth.uid());

-- site settings
drop policy if exists "anyone reads settings" on public.site_settings;
create policy "anyone reads settings" on public.site_settings
  for select to anon, authenticated using (true);

drop policy if exists "staff write settings" on public.site_settings;
create policy "staff write settings" on public.site_settings
  for insert to authenticated with check (public.is_staff());

drop policy if exists "staff update settings" on public.site_settings;
create policy "staff update settings" on public.site_settings
  for update to authenticated using (public.is_staff()) with check (public.is_staff());

-- ---------------------------------------------------------------- live updates for the dashboard

do $$
begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'appointments') then
    alter publication supabase_realtime add table public.appointments;
  end if;
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'leads') then
    alter publication supabase_realtime add table public.leads;
  end if;
end $$;
