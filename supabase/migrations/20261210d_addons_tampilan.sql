-- Sudah dijalankan (10 Des 2026): tampilan kartu add-on di checkout.
alter table public.addons add column if not exists ikon text, add column if not exists gambar_url text, add column if not exists badge text;
alter table public.addons add constraint addons_badge_len check (badge is null or char_length(badge) <= 20);
