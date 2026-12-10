import { BookOpen, CirclePlus, Clapperboard, Crown, Gift, Headphones, Layers, MessagesSquare, Palette, Rocket, Sparkles, Zap, type LucideIcon } from 'lucide-react';

// Ikon pilihan untuk kartu add-on (kunci disimpan di kolom addons.ikon). Default: kilau (Sparkles).
export const IKON_ADDON: Record<string, LucideIcon> = {
  kilau: Sparkles, hadiah: Gift, cepat: Zap, tambah: CirclePlus, buku: BookOpen, video: Clapperboard,
  bantuan: Headphones, desain: Palette, roket: Rocket, premium: Crown, konsultasi: MessagesSquare, template: Layers,
};
export const IKON_DEFAULT = 'kilau';
export const ikonAddon = (k?: string | null) => IKON_ADDON[k ?? ''] ?? Sparkles;
