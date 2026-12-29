-- Bliss Nail Bar database. Run once in Supabase: SQL Editor > New query > paste all > Run.
-- Safe to re-run: it only creates what is missing and replaces the policies.
--
-- Who can do what:
--   * Anyone on the website can SEND a booking request or a contact message (insert only).
--     They can never read, change or delete anything.
--   * Staff (signed-in users listed in public.staff) can read and update requests, read messages,
--     and edit the site settings.
--   * Customers (signed-in users) can read and edit only their own details, and see their own bookings
--     through my_bookings(), which leaves out the staff notes.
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

-- One row per customer account. The email address itself lives in auth.users.
create table if not exists public.customers (
  user_id          uuid primary key references auth.users (id) on delete cascade,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  name             text not null check (char_length(name) between 1 and 120),
  phone            text not null default '' check (char_length(phone) <= 30),
  birth_month      int,
  birth_day        int,
  -- the customer asked for birthday wishes and promotions by email, and when they last changed it
  email_offers     boolean not null default false,
  email_offers_at  timestamptz,
  constraint customers_birthday_check check (
    (birth_month is null and birth_day is null)
    or (
      birth_month is not null and birth_day is not null
      and birth_month between 1 and 12
      and birth_day between 1 and
        case when birth_month = 2 then 29 when birth_month in (4, 6, 9, 11) then 30 else 31 end
    )
  )
);

-- The account a new booking belongs to: the signed-in customer. Empty for guests, for staff (who book for
-- other people), and for a device still signed in to an account that has been deleted.
create or replace function public.booking_customer()
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select u.id from auth.users u
  where u.id = auth.uid() and not exists (select 1 from public.staff s where s.user_id = u.id);
$$;

revoke all on function public.booking_customer() from public;
grant execute on function public.booking_customer() to anon, authenticated;

alter table public.appointments
  add column if not exists customer_id uuid references auth.users (id) on delete set null;
alter table public.appointments
  alter column customer_id set default public.booking_customer();

create index if not exists appointments_customer_idx on public.appointments (customer_id);
create index if not exists appointments_email_idx on public.appointments (lower(email));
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

-- ---------------------------------------------------------------- customer accounts

-- Keeps the dates honest: the browser can't choose when consent was given.
create or replace function public.stamp_customer()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  if tg_op = 'INSERT' then
    new.created_at := now();
    new.email_offers_at := case when new.email_offers then now() end;
  else
    new.created_at := old.created_at;
    new.email_offers_at :=
      case when new.email_offers is distinct from old.email_offers then now() else old.email_offers_at end;
  end if;
  return new;
end;
$$;

drop trigger if exists stamp_customer on public.customers;
create trigger stamp_customer before insert or update on public.customers
  for each row execute function public.stamp_customer();

-- The signed-in customer's bookings: sent from their account, or sent as a guest with the email
-- address they have since confirmed. Staff notes are deliberately not returned.
create or replace function public.my_bookings()
returns table (
  id uuid, created_at timestamptz, date date, "time" text, service_name text,
  estimate text, guests int, status text
)
language sql
stable
security definer
set search_path = ''
as $$
  select a.id, a.created_at, a.date, a.time, a.service_name, a.estimate, a.guests, a.status
  from public.appointments a
  join auth.users u on u.id = auth.uid()
  where a.customer_id = u.id
     or (a.customer_id is null
         and a.email <> ''
         and u.email_confirmed_at is not null
         and lower(a.email) = lower(u.email))
  order by a.date desc, a.created_at desc;
$$;

-- Deletes the signed-in customer's account and details. The salon keeps its booking records.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if public.is_staff() then
    raise exception 'Staff accounts are removed in the Supabase dashboard';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.my_bookings() from public, anon;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.my_bookings() to authenticated;
grant execute on function public.delete_my_account() to authenticated;

-- ---------------------------------------------------------------- row level security

alter table public.appointments  enable row level security;
alter table public.leads         enable row level security;
alter table public.staff         enable row level security;
alter table public.site_settings enable row level security;
alter table public.customers     enable row level security;

-- customers: each person sees and edits only their own row
revoke all on public.customers from anon, authenticated;
grant select, insert, update on public.customers to authenticated;

drop policy if exists "read own details" on public.customers;
create policy "read own details" on public.customers
  for select to authenticated using (user_id = auth.uid());

drop policy if exists "create own details" on public.customers;
create policy "create own details" on public.customers
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "edit own details" on public.customers;
create policy "edit own details" on public.customers
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- appointments
drop policy if exists "public can send requests" on public.appointments;
create policy "public can send requests" on public.appointments
  for insert to anon, authenticated
  with check (
    status = 'pending' and staff_note is null and (customer_id is null or customer_id = auth.uid())
  );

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
