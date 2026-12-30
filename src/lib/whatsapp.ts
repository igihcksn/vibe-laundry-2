// Pembuat teks pesan dan tautan resmi WhatsApp dengan encodeURIComponent.

import { APP_NAME, WHATSAPP_NUMBER } from '../config.ts';
import { formatDisplayPhone, formatRupiah } from './format.ts';
import type { OrderRecord } from './types.ts';

/**
 * Menyusun isi pesan pesanan WhatsApp memakai angka yang sama persis dengan tampilan dan database.
 */
export function buildWhatsAppMessage(order: OrderRecord, estimatedDuration: string): string {
  const shortOrderId = order.id.slice(0, 8).toUpperCase();
  const lines = [
    `Halo ${APP_NAME}, saya ingin memesan layanan cuci sepatu.`,
    '',
    `Kode Pesanan: #${shortOrderId}`,
    `Nama: ${order.customer_name}`,
    `Nomor WhatsApp: ${formatDisplayPhone(order.customer_phone)}`,
    `Layanan: ${order.service_name}`,
    `Tambahan Express Delivery: ${order.is_express ? 'Ya' : 'Tidak'}`,
    `Jumlah: ${order.quantity} pasang`,
    `Estimasi Selesai: ${estimatedDuration}`,
    `Biaya Layanan: ${formatRupiah(order.unit_price * order.quantity)}`,
  ];

  if (order.is_express) {
    lines.push(`Biaya Express Delivery: ${formatRupiah(order.express_fee * order.quantity)}`);
  }

  lines.push(`Total Estimasi: ${formatRupiah(order.total_price)}`);

  if (order.notes) {
    lines.push(`Catatan: ${order.notes}`);
  }

  lines.push('', 'Mohon konfirmasi jadwal antar atau jemput sepatu. Terima kasih.');

  return lines.join('\n');
}

/**
 * Membuat tautan resmi https://wa.me/ dengan isi pesan yang sudah di-encode aman.
 */
export function buildWhatsAppUrl(message: string, targetNumber: string = WHATSAPP_NUMBER): string {
  const digitsOnly = targetNumber.replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
