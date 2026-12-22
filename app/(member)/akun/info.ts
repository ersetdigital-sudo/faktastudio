import { BookOpen, FileCode2, Folder, MessageSquareText, Package, ScrollText, Sparkles } from 'lucide-react';

export const IKON_KAT: Record<string, typeof Folder> = { 'Video Kartun': Sparkles, 'Video Ilustrasi': BookOpen, Skill: Sparkles, Panduan: BookOpen, Prompt: MessageSquareText, 'Instruksi project': FileCode2, Lisensi: ScrollText, 'Paket lengkap': Package };
export const ikonKat = (k: string) => IKON_KAT[k] ?? Folder;
export const ukuranTeks = (b?: number | null) => (!b ? '' : b < 1024 * 1024 ? `${Math.max(1, Math.round(b / 1024))} KB` : `${(b / 1024 / 1024).toFixed(1).replace('.', ',')} MB`);
export const format = (path: string) => path.split('.').pop()?.toUpperCase() ?? '';
export const baris = (t?: string | null) => (t ?? '').split('\n').map((x) => x.trim()).filter(Boolean);
export type FileRow = { id: number; judul: string; versi: string | null; catatan: string | null; kategori: string; urutan: number; created_at: string; deskripsi: string | null; isi: string | null; cara: string | null; ukuran: number | null; path: string; skill?: string | null };
export const KOLOM = 'id, judul, versi, catatan, kategori, urutan, created_at, deskripsi, isi, cara, ukuran, path';

// Unduhan dikelompokkan per skill. Kolom `skill` belum ada di tabel: semua file lama otomatis masuk Faktoon.
// Setelah kolom ditambah (lihat supabase/schema.sql bagian akhir), file skill lain ikut terkelompok tanpa ubah kode.
export const SKILL_DEFAULT = 'fakta-studio';
export const skillDari = (f: FileRow) => f.skill || SKILL_DEFAULT;
