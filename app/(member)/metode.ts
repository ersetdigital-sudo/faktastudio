import { Building2, CreditCard, QrCode, Wallet } from 'lucide-react';

export type Metode = { id: number; jenis: string; nama: string; nomor: string | null; atas_nama: string | null; petunjuk: string | null; gambar_url: string | null };
export const JENIS = ['bank', 'ewallet', 'qris', 'lainnya'] as const;
export const IKON_JENIS: Record<string, typeof Wallet> = { bank: Building2, ewallet: Wallet, qris: QrCode, lainnya: CreditCard };
export const LABEL_JENIS: Record<string, string> = { bank: 'Transfer bank', ewallet: 'E-wallet', qris: 'QRIS', lainnya: 'Lainnya' };
export const LABEL_NOMOR: Record<string, string> = { bank: 'Nomor rekening', ewallet: 'Nomor', qris: 'Nomor', lainnya: 'Nomor' };
