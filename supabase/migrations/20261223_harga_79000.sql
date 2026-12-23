-- Harga paket ditentukan fungsi ini, bukan kiriman dari web. Samakan dengan PRICE di app/config.ts.
create or replace function public.harga_paket() returns integer
  language sql immutable set search_path to '' as $$ select 79000 $$;
