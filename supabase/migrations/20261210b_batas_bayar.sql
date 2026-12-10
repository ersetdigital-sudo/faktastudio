-- Batas waktu bayar: disimpan per pesanan (durasi dari config.ts BATAS_BAYAR_JAM, dibatasi 1-72 jam).
alter table public.orders add column batas_bayar timestamptz;
update public.orders set batas_bayar = created_at + interval '24 hours' where sumber = 'checkout' and batas_bayar is null;

drop function public.buat_pesanan(text, text, text, bigint, text, integer);
create function public.buat_pesanan(p_nama text, p_email text, p_wa text, p_metode bigint, p_produk text, p_harga integer, p_batas_jam integer default 24)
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
  if (select count(*) from public.orders where lower(email) = p_email and created_at > now() - interval '1 hour') >= 5
     or (select count(*) from public.orders where sumber = 'checkout' and created_at > now() - interval '10 minutes') >= 60 then
    raise exception 'sibuk';
  end if;
  insert into public.orders (nama, email, wa, produk, harga, status, sumber, metode_id, metode, batas_bayar)
  values (p_nama, p_email, p_wa, coalesce(nullif(btrim(p_produk), ''), 'Fakta Studio V2'), p_harga, 'menunggu', 'checkout', m.id,
    jsonb_build_object('jenis', m.jenis, 'nama', m.nama, 'nomor', m.nomor, 'atas_nama', m.atas_nama, 'petunjuk', m.petunjuk, 'gambar_url', m.gambar_url),
    now() + make_interval(hours => least(greatest(coalesce(p_batas_jam, 24), 1), 72)))
  returning token into t;
  return t;
end $$;

drop function public.lihat_pesanan(uuid);
create function public.lihat_pesanan(p_token uuid)
returns table (id bigint, nama text, email text, wa text, produk text, harga integer, status text, metode jsonb, ada_bukti boolean, dilaporkan_at timestamptz, created_at timestamptz, batas_bayar timestamptz)
language sql stable security definer set search_path = '' as $$
  select o.id, o.nama, o.email, o.wa, o.produk, o.harga, o.status, o.metode, o.bukti_path is not null, o.dilaporkan_at, o.created_at, o.batas_bayar
  from public.orders o where o.token = p_token
$$;

-- Lewat batas: pembeli tidak bisa lapor/unggah bukti lagi (admin tetap bisa aktifkan manual).
create or replace function public.token_menunggu(p text) returns boolean
language sql stable security definer set search_path = '' as $$
  select p ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
    and exists (select 1 from public.orders where token = p::uuid and status = 'menunggu' and (batas_bayar is null or batas_bayar > now()))
$$;

create or replace function public.lapor_bayar(p_token uuid, p_bukti text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if p_bukti is not null and p_bukti not like p_token::text || '/%' then raise exception 'bukti'; end if;
  update public.orders set dilaporkan_at = now(), bukti_path = coalesce(p_bukti, bukti_path)
  where token = p_token and status = 'menunggu' and (batas_bayar is null or batas_bayar > now());
  return found;
end $$;

revoke execute on function public.buat_pesanan, public.lihat_pesanan from public;
grant execute on function public.buat_pesanan, public.lihat_pesanan to anon, authenticated;
