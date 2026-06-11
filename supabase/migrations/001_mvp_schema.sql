-- Porto Merdeka Phase 2 MVP schema
-- Safe to review before running in Supabase SQL editor or CLI.

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  monthly_dividend_target numeric not null default 4000000,
  target_age integer not null default 45,
  current_age integer not null default 31,
  monthly_investment numeric not null default 5000000,
  assumed_dividend_yield numeric not null default 6,
  currency text not null default 'IDR',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint app_settings_non_negative check (
    monthly_dividend_target >= 0
    and target_age >= 0
    and current_age >= 0
    and monthly_investment >= 0
    and assumed_dividend_yield >= 0
  )
);

create table if not exists public.holdings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  stock_code text not null,
  company_name text,
  sector text,
  category text,
  lot numeric not null default 0,
  average_price numeric not null default 0,
  current_price numeric not null default 0,
  dividend_per_share numeric not null default 0,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint holdings_stock_code_not_blank check (length(trim(stock_code)) > 0),
  constraint holdings_non_negative check (
    lot >= 0
    and average_price >= 0
    and current_price >= 0
    and dividend_per_share >= 0
  )
);

create index if not exists holdings_user_id_idx on public.holdings(user_id);
create index if not exists holdings_user_stock_code_idx on public.holdings(user_id, stock_code);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists set_app_settings_updated_at on public.app_settings;
create trigger set_app_settings_updated_at
before update on public.app_settings
for each row execute function public.set_updated_at();

drop trigger if exists set_holdings_updated_at on public.holdings;
create trigger set_holdings_updated_at
before update on public.holdings
for each row execute function public.set_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;

  insert into public.app_settings (
    user_id,
    monthly_dividend_target,
    target_age,
    current_age,
    monthly_investment,
    assumed_dividend_yield,
    currency
  )
  values (new.id, 4000000, 45, 31, 5000000, 6, 'IDR')
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.app_settings enable row level security;
alter table public.holdings enable row level security;

drop policy if exists "Profiles are viewable by owner" on public.profiles;
create policy "Profiles are viewable by owner"
on public.profiles for select
to authenticated
using (auth.uid() = id);

drop policy if exists "Profiles are updatable by owner" on public.profiles;
create policy "Profiles are updatable by owner"
on public.profiles for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "Settings are viewable by owner" on public.app_settings;
create policy "Settings are viewable by owner"
on public.app_settings for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Settings are insertable by owner" on public.app_settings;
create policy "Settings are insertable by owner"
on public.app_settings for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Settings are updatable by owner" on public.app_settings;
create policy "Settings are updatable by owner"
on public.app_settings for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Holdings are viewable by owner" on public.holdings;
create policy "Holdings are viewable by owner"
on public.holdings for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Holdings are insertable by owner" on public.holdings;
create policy "Holdings are insertable by owner"
on public.holdings for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Holdings are updatable by owner" on public.holdings;
create policy "Holdings are updatable by owner"
on public.holdings for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Holdings are deletable by owner" on public.holdings;
create policy "Holdings are deletable by owner"
on public.holdings for delete
to authenticated
using (auth.uid() = user_id);
