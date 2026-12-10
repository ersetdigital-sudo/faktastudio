-- Checkout mandiri: metode bayar diatur admin, pembeli bikin pesanan sendiri tanpa WhatsApp.

create table public.metode_bayar (
  id bigint generated always as identity primary key,
  jenis text not null default 'bank' check (jenis in ('bank', 'ewallet', 'qris', 'lainnya')),
  nama text not null,                 -- misal BCA, DANA, QRIS
  nomor text,                         -- no rekening / no HP e-wallet
  atas_nama text,
  petunjuk text,                      -- teks bebas, satu langkah per baris
  gambar_url text,                    -- gambar QRIS (bucket publik 'metode')
  aktif boolean not null default true,
  urutan integer not null default 0,
  created_at timestamptz not null default now()
);
alter table public.metode_bayar enable row level security;
create policy "publik lihat metode aktif" on public.metode_bayar for select to anon, authenticated using (aktif);
create policy "admin kelola metode" on public.metode_bayar for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

alter table public.orders
  add column token uuid not null default gen_random_uuid() unique,   -- link halaman bayar pembeli
  add column metode_id bigint references public.metode_bayar on delete set null,
  add column metode jsonb,                                           -- salinan metode saat pesan
  add column bukti_path text,                                        -- file di bucket 'bukti'
  add column dilaporkan_at timestamptz;                              -- pembeli klik "sudah bayar"

-- Pembeli (tanpa login) membuat pesanan. Hanya lewat fungsi ini, tabel orders tetap tertutup.
create function public.buat_pesanan(p_nama text, p_email text, p_wa text, p_metode bigint, p_produk text, p_harga integer)
returns uuid language plpgsql security definer set search_path = '' as $$
declare m public.metode_bayar; t uuid;
begin
  p_nama := btrim(coalesce(p_nama, '')); p_email := lower(btrim(coalesce(p_email, ''))); p_wa := regexp_replace(coalesce(p_wa, ''), '\D', '', 'g');
  if length(p_nama) < 2 or length(p_nama) > 80 then raise exception 'nama'; end if;
  if p_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' or length(p_email) > 120 then raise exception 'email'; end if;
  if p_wa !~ '^(0|62)8\d{7,12}$' then raise exception 'wa'; end if;
  if p_harga is null or p_harga < 1000 or length(coalesce(p_produk, '')) > 80 then raise exception 'produk'; end if;
  select * into m from public.metode_bayar where id = p_metode and aktif;
  if not found then raise exception 'metode'; end if;
  -- rem anti-spam sederhana
  if (select count(*) from public.orders where lower(email) = p_email and created_at > now() - interval '1 hour') >= 5
     or (select count(*) from public.orders where sumber = 'checkout' and created_at > now() - interval '10 minutes') >= 60 then
    raise exception 'sibuk';
  end if;
  insert into public.orders (nama, email, wa, produk, harga, status, sumber, metode_id, metode)
  values (p_nama, p_email, p_wa, coalesce(nullif(btrim(p_produk), ''), 'Fakta Studio V2'), p_harga, 'menunggu', 'checkout', m.id,
    jsonb_build_object('jenis', m.jenis, 'nama', m.nama, 'nomor', m.nomor, 'atas_nama', m.atas_nama, 'petunjuk', m.petunjuk, 'gambar_url', m.gambar_url))
  returning token into t;
  return t;
end $$;

-- Halaman bayar: siapa pun yang pegang token (link acak) bisa lihat pesanan itu saja.
create function public.lihat_pesanan(p_token uuid)
returns table (id bigint, nama text, email text, wa text, produk text, harga integer, status text, metode jsonb, ada_bukti boolean, dilaporkan_at timestamptz, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select o.id, o.nama, o.email, o.wa, o.produk, o.harga, o.status, o.metode, o.bukti_path is not null, o.dilaporkan_at, o.created_at
  from public.orders o where o.token = p_token
$$;

-- Dipakai policy storage: unggah bukti hanya ke folder token pesanan yang masih menunggu.
create function public.token_menunggu(p text) returns boolean
language sql stable security definer set search_path = '' as $$
  select p ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and exists (select 1 from public.orders where token = p::uuid and status = 'menunggu')
$$;

-- Pembeli lapor sudah bayar (bukti opsional, harus di folder tokennya sendiri).
create function public.lapor_bayar(p_token uuid, p_bukti text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if p_bukti is not null and p_bukti not like p_token::text || '/%' then raise exception 'bukti'; end if;
  update public.orders set dilaporkan_at = now(), bukti_path = coalesce(p_bukti, bukti_path)
  where token = p_token and status = 'menunggu';
  return found;
end $$;

revoke execute on function public.buat_pesanan, public.lihat_pesanan, public.token_menunggu, public.lapor_bayar from public;
grant execute on function public.buat_pesanan, public.lihat_pesanan, public.token_menunggu, public.lapor_bayar to anon, authenticated;

-- Bukti transfer: PRIVATE, maks 5 MB, gambar/PDF. Pembeli hanya bisa unggah, admin yang bisa lihat.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('bukti', 'bukti', false, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'application/pdf']);
create policy "pembeli unggah bukti" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'bukti' and public.token_menunggu((storage.foldername(name))[1]));
create policy "admin lihat bukti" on storage.objects for select to authenticated
  using (bucket_id = 'bukti' and (select public.is_admin()));
create policy "admin hapus bukti" on storage.objects for delete to authenticated
  using (bucket_id = 'bukti' and (select public.is_admin()));

-- Gambar QRIS: bucket publik (siapa pun bisa lihat lewat URL), upload hanya admin.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('metode', 'metode', true, 2097152, array['image/jpeg', 'image/png', 'image/webp']);
create policy "admin upload metode" on storage.objects for insert to authenticated
  with check (bucket_id = 'metode' and (select public.is_admin()));
create policy "admin hapus metode" on storage.objects for delete to authenticated
  using (bucket_id = 'metode' and (select public.is_admin()));
