-- Skema member area Fakta Studio. Jalankan sekali di SQL editor Supabase (project baru).

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  nama text,
  wa text,
  role text not null default 'pelanggan' check (role in ('pelanggan', 'admin')),
  created_at timestamptz not null default now()
);

create table public.orders (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users on delete set null,
  nama text not null,
  wa text,
  email text not null,
  produk text not null default 'Fakta Studio V2',
  harga integer not null default 0,
  status text not null default 'menunggu' check (status in ('menunggu', 'lunas', 'batal')),
  sumber text not null default 'wa',           -- 'wa' sekarang, 'lynk' nanti
  ref_eksternal text unique,                   -- id transaksi Lynk.id nanti, supaya webhook tidak dobel
  catatan text,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);
create index on public.orders (user_id);
create index on public.orders (lower(email));

create table public.unduhan (
  id bigint generated always as identity primary key,
  judul text not null,
  versi text,
  path text not null,                          -- path file di bucket 'paket'
  catatan text,
  created_at timestamptz not null default now()
);

-- Profil dibuat otomatis saat akun dibuat (nama & wa dari metadata).
create function public.buat_profil() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, nama, wa)
  values (new.id, new.raw_user_meta_data->>'nama', new.raw_user_meta_data->>'wa');
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.buat_profil();

create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

create function public.punya_akses() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.orders where user_id = auth.uid() and status = 'lunas')
$$;

alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.unduhan enable row level security;

-- Pelanggan: hanya baca datanya sendiri. Admin: semua.
create policy "profil sendiri atau admin" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
create policy "admin ubah profil" on public.profiles for update to authenticated
  using ((select public.is_admin()));

create policy "pesanan sendiri atau admin" on public.orders for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "admin tambah pesanan" on public.orders for insert to authenticated
  with check ((select public.is_admin()));
create policy "admin ubah pesanan" on public.orders for update to authenticated
  using ((select public.is_admin()));
create policy "admin hapus pesanan" on public.orders for delete to authenticated
  using ((select public.is_admin()));

create policy "pembeli lunas atau admin lihat unduhan" on public.unduhan for select to authenticated
  using ((select public.punya_akses()) or (select public.is_admin()));
create policy "admin kelola unduhan" on public.unduhan for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- Storage PRIVATE: file hanya bisa diambil (signed URL) oleh pembeli lunas; upload hanya admin.
insert into storage.buckets (id, name, public) values ('paket', 'paket', false);
create policy "pembeli lunas baca paket" on storage.objects for select to authenticated
  using (bucket_id = 'paket' and ((select public.punya_akses()) or (select public.is_admin())));
create policy "admin upload paket" on storage.objects for insert to authenticated
  with check (bucket_id = 'paket' and (select public.is_admin()));
create policy "admin hapus paket" on storage.objects for delete to authenticated
  using (bucket_id = 'paket' and (select public.is_admin()));

revoke execute on function public.buat_profil() from public, anon, authenticated;
revoke execute on function public.is_admin() from public, anon;
revoke execute on function public.punya_akses() from public, anon;

-- Admin membuat akun pembeli (email langsung terkonfirmasi) tanpa kunci rahasia di aplikasi.
-- Kalau email sudah terdaftar, kembalikan id yang ada (baru = false).
create function public.admin_buat_akun(p_email text, p_password text, p_nama text, p_wa text, out user_id uuid, out baru boolean)
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_admin() then raise exception 'hanya admin'; end if;
  select id into user_id from auth.users where lower(email) = lower(p_email);
  baru := user_id is null;
  if not baru then return; end if;
  user_id := gen_random_uuid();
  insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change, email_change_token_current, phone_change, phone_change_token, reauthentication_token)
  values ('00000000-0000-0000-0000-000000000000', user_id, 'authenticated', 'authenticated', lower(p_email),
    extensions.crypt(p_password, extensions.gen_salt('bf')), now(),
    '{"provider":"email","providers":["email"]}', jsonb_build_object('nama', p_nama, 'wa', p_wa), now(), now(),
    '', '', '', '', '', '', '', '');
  insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  values (gen_random_uuid(), user_id, user_id::text,
    jsonb_build_object('sub', user_id::text, 'email', lower(p_email), 'email_verified', true), 'email', now(), now(), now());
end $$;
revoke execute on function public.admin_buat_akun from public, anon;
grant execute on function public.admin_buat_akun to authenticated;

-- File unduhan per kategori (Skill, Panduan, Prompt, ...) dan urutan tampil.
alter table public.unduhan add column kategori text not null default 'Lainnya', add column urutan integer not null default 0;

-- Detail file untuk pembeli: deskripsi, isi (satu poin per baris), cara pakai (satu langkah per baris), ukuran byte.
alter table public.unduhan add column deskripsi text, add column isi text, add column cara text, add column ukuran bigint;

-- BELUM DIJALANKAN (siapkan saat skill kedua mau dijual): unduhan per skill.
-- Aman untuk data lama: semua baris yang ada otomatis jadi 'fakta-studio'. Kode member area sudah siap membacanya.
-- alter table public.unduhan add column if not exists skill text not null default 'fakta-studio';
-- create index if not exists unduhan_skill_idx on public.unduhan (skill);

-- Checkout mandiri + metode bayar (sudah dijalankan 10 Des 2026): lihat supabase/migrations/20261210_checkout.sql
-- Batas bayar + add-ons (sudah dijalankan 10 Des 2026): lihat supabase/migrations/20261210c_addons_batas_bayar.sql
