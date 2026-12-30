// Konfigurasi utama layanan, tarif contoh, batas validasi, dan status pesanan.

export type ServiceCode = 'deep_clean';

export type OrderStatus = 'pending' | 'diproses' | 'selesai' | 'dibatalkan';

export interface ServicePackage {
  code: ServiceCode;
  name: string;
  description: string;
  price: number;
  estimatedDuration: string;
}

export interface ExpressAddon {
  name: string;
  description: string;
  price: number;
  estimatedDuration: string;
}

export interface OrderStatusMeta {
  value: OrderStatus;
  label: string;
  badgeClass: string;
}

export const APP_NAME = 'Custom Sneaker Cleaning & Restoration';

// Ganti nomor di bawah dengan nomor WhatsApp bisnis resmi toko kamu (format 62xxx).
export const WHATSAPP_NUMBER = '6281234567890';

export const SERVICES: ServicePackage[] = [
  {
    code: 'deep_clean',
    name: 'Deep Clean',
    description: 'Pencucian menyeluruh bagian upper, midsole, outsole, insole, dan tali sepatu.',
    price: 75000,
    estimatedDuration: '3 hari kerja',
  },
];

export const EXPRESS_ADDON: ExpressAddon = {
  name: 'Express Delivery',
  description: 'Prioritas pengerjaan dan antar kembali lebih cepat.',
  price: 35000,
  estimatedDuration: '24 jam',
};

export const QUANTITY_LIMITS = {
  min: 1,
  max: 50,
} as const;

export const VALIDATION_LIMITS = {
  nameMin: 2,
  nameMax: 120,
  phoneDigitsMin: 10,
  phoneDigitsMax: 16,
  notesMax: 250,
} as const;

export const ORDER_STATUSES: Record<OrderStatus, OrderStatusMeta> = {
  pending: {
    value: 'pending',
    label: 'Menunggu',
    badgeClass: 'bg-amber-50 text-amber-800',
  },
  diproses: {
    value: 'diproses',
    label: 'Diproses',
    badgeClass: 'bg-blue-50 text-blue-800',
  },
  selesai: {
    value: 'selesai',
    label: 'Selesai',
    badgeClass: 'bg-emerald-50 text-emerald-800',
  },
  dibatalkan: {
    value: 'dibatalkan',
    label: 'Dibatalkan',
    badgeClass: 'bg-neutral-100 text-neutral-800',
  },
};

export const ORDER_STATUS_LIST: OrderStatus[] = [
  'pending',
  'diproses',
  'selesai',
  'dibatalkan',
];

export const STATUS_FILTER_OPTIONS: Array<{ value: 'all' | OrderStatus; label: string }> = [
  { value: 'all', label: 'Semua' },
  { value: 'pending', label: 'Menunggu' },
  { value: 'diproses', label: 'Diproses' },
  { value: 'selesai', label: 'Selesai' },
  { value: 'dibatalkan', label: 'Dibatalkan' },
];
