// Fungsi pemformatan tunggal untuk Rupiah bulat, waktu WIB, dan nomor telepon Indonesia.

/**
 * Mengubah bilangan bulat ke format Rupiah Indonesia tanpa spasi atau desimal.
 * Contoh: 75000 -> "Rp75.000".
 */
export function formatRupiah(amount: number): string {
  const safeInteger = Number.isFinite(amount) ? Math.round(amount) : 0;
  const formatted = new Intl.NumberFormat('id-ID', {
    maximumFractionDigits: 0,
  }).format(safeInteger);
  return `Rp${formatted}`;
}

/**
 * Mengubah stempel waktu ISO menjadi format tanggal dan jam WIB.
 * Contoh: "29 Desember 2026, 18.45 WIB".
 */
export function formatWibTimestamp(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return '-';
  }

  const datePart = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(date);

  const timeParts = new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta',
  }).formatToParts(date);

  const hour = timeParts.find((part) => part.type === 'hour')?.value ?? '00';
  const minute = timeParts.find((part) => part.type === 'minute')?.value ?? '00';

  return `${datePart}, ${hour}.${minute} WIB`;
}

/**
 * Membersihkan nomor telepon Indonesia dan menormalkan awalan ke format 62xxx.
 * Mengembalikan string kosong jika format awal tidak sesuai.
 */
export function normalizeIndonesianPhone(rawPhone: string): string {
  const cleaned = rawPhone.trim().replace(/[\s\-().]/g, '');

  if (cleaned.startsWith('+62')) {
    const rest = cleaned.slice(3);
    return /^\d+$/.test(rest) ? `62${rest}` : '';
  }

  if (cleaned.startsWith('62')) {
    const rest = cleaned.slice(2);
    return /^\d+$/.test(rest) ? `62${rest}` : '';
  }

  if (cleaned.startsWith('08')) {
    const rest = cleaned.slice(1);
    return /^\d+$/.test(rest) ? `62${rest}` : '';
  }

  return '';
}

/**
 * Menampilkan nomor 62xxx dengan awalan tanda tambah agar mudah dibaca.
 */
export function formatDisplayPhone(normalizedPhone: string): string {
  if (!normalizedPhone) {
    return '-';
  }
  return normalizedPhone.startsWith('62') ? `+${normalizedPhone}` : normalizedPhone;
}
