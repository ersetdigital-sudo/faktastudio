import { BookOpen, Clapperboard, Crown, Gift, Headphones, Layers, MessagesSquare, PackagePlus, Palette, Rocket, Sparkles, Zap, type LucideIcon } from 'lucide-react';

// Ikon pilihan untuk kartu add-on (kunci disimpan di kolom addons.ikon).
export const IKON_ADDON: Record<string, LucideIcon> = {
  paket: PackagePlus, kilau: Sparkles, hadiah: Gift, buku: BookOpen, video: Clapperboard, bantuan: Headphones,
  desain: Palette, cepat: Zap, roket: Rocket, premium: Crown, konsultasi: MessagesSquare, template: Layers,
};
export const ikonAddon = (k?: string | null) => IKON_ADDON[k ?? ''] ?? PackagePlus;
