create table if not exists public.portfolio_orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text,
  address text,
  note text,
  items jsonb not null,
  total integer not null,
  channel text not null default 'checkout',
  status text not null default 'new'
);
alter table public.portfolio_orders enable row level security;

create table if not exists public.portfolio_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text,
  message text not null
);
alter table public.portfolio_messages enable row level security;

create table if not exists public.portfolio_projects (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  url text not null unique,
  "desc" text not null default '',
  cat text not null default 'Websites'
);
alter table public.portfolio_projects enable row level security;
