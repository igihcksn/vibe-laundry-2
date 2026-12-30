-- Skema tabel pesanan untuk Custom Sneaker Cleaning & Restoration.
-- Jalankan file ini di SQL Editor pada proyek Supabase kamu.

create extension if not exists pgcrypto;

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(trim(customer_name)) between 2 and 120),
  customer_phone text not null check (customer_phone ~ '^62[0-9]{8,14}$'),
  service_code text not null check (service_code in ('deep_clean')),
  service_name text not null,
  is_express boolean not null default false,
  quantity integer not null check (quantity between 1 and 50),
  unit_price integer not null check (unit_price >= 0),
  express_fee integer not null default 0 check (express_fee >= 0),
  total_price integer not null check (total_price = (unit_price + express_fee) * quantity),
  notes text not null default '' check (char_length(notes) <= 250),
  status text not null default 'pending' check (status in ('pending', 'diproses', 'selesai', 'dibatalkan')),
  created_at timestamptz not null default now()
);

create index if not exists orders_created_at_idx on public.orders (created_at desc);

-- Aktifkan Row Level Security (RLS).
alter table public.orders enable row level security;

-- Catatan keamanan dan trade-off:
-- Kebijakan di bawah membuka baca, tambah, dan ubah status untuk kunci publik (anon)
-- agar prototipe langsung berfungsi tanpa login admin.
-- Untuk toko produksi, batasi policy SELECT dan UPDATE hanya bagi pengguna admin
-- yang sudah masuk memakai Supabase Auth (to authenticated).

drop policy if exists "Izinkan baca pesanan publik" on public.orders;
create policy "Izinkan baca pesanan publik"
  on public.orders
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Izinkan tambah pesanan baru" on public.orders;
create policy "Izinkan tambah pesanan baru"
  on public.orders
  for insert
  to anon, authenticated
  with check (status = 'pending');

drop policy if exists "Izinkan ubah status pesanan" on public.orders;
create policy "Izinkan ubah status pesanan"
  on public.orders
  for update
  to anon, authenticated
  using (true)
  with check (status in ('pending', 'diproses', 'selesai', 'dibatalkan'));
