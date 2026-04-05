-- XVII Scents — run in Supabase SQL Editor
-- Products (matches app types)

create table if not exists public.products (
  id text primary key,
  slug text unique not null,
  name text not null,
  description text not null,
  price numeric not null,
  image text not null,
  category text not null check (category in ('Men','Women','Unisex')),
  tags text[] not null default '{}',
  stock int not null default 0,
  popularity int not null default 0
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  customer_name text not null,
  customer_email text,
  phone text not null,
  address text not null,
  city text not null,
  payment_method text not null,
  subtotal numeric not null,
  discount numeric not null default 0,
  total numeric not null,
  promo_code text,
  status text not null default 'pending',
  items_json jsonb not null
);

alter table public.products enable row level security;
alter table public.orders enable row level security;

drop policy if exists "Public read products" on public.products;
create policy "Public read products"
  on public.products for select
  using (true);

drop policy if exists "Public insert orders" on public.orders;
create policy "Public insert orders"
  on public.orders for insert
  with check (true);

drop policy if exists "Auth manage products" on public.products;
create policy "Auth manage products"
  on public.products for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Auth read orders" on public.orders;
create policy "Auth read orders"
  on public.orders for select
  to authenticated
  using (true);

drop policy if exists "Auth update orders" on public.orders;
create policy "Auth update orders"
  on public.orders for update
  to authenticated
  using (true)
  with check (true);
