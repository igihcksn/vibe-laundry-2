// Operasi baca, tambah, dan perbarui status pesanan pada tabel public.orders Supabase.

import { ORDER_STATUS_LIST, type OrderStatus } from '../config.ts';
import { isSupabaseConfigured, supabase } from './supabase.ts';
import type { CreateOrderInput, OrderRecord } from './types.ts';

const ORDERS_TABLE = 'orders';
const ORDER_COLUMNS =
  'id, customer_name, customer_phone, service_code, service_name, is_express, quantity, unit_price, express_fee, total_price, notes, status, created_at';

export const SUPABASE_NOT_CONFIGURED_MESSAGE =
  'Koneksi Supabase belum diatur. Tambahkan VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY pada variabel lingkungan sebelum menjalankan penyimpanan.';

function ensureClient() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(SUPABASE_NOT_CONFIGURED_MESSAGE);
  }
  return supabase;
}

/**
 * Mengambil seluruh riwayat pesanan terbaru dari Supabase.
 */
export async function fetchOrders(): Promise<OrderRecord[]> {
  const client = ensureClient();
  const { data, error } = await client
    .from(ORDERS_TABLE)
    .select(ORDER_COLUMNS)
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) {
    throw new Error('Gagal memuat riwayat pesanan dari Supabase. Periksa koneksi atau kebijakan akses tabel orders.');
  }

  return (data ?? []) as OrderRecord[];
}

/**
 * Menyimpan pesanan baru berstatus awal pending ke Supabase.
 */
export async function createOrder(input: CreateOrderInput): Promise<OrderRecord> {
  const client = ensureClient();
  const payload = {
    customer_name: input.customer_name,
    customer_phone: input.customer_phone,
    service_code: input.service_code,
    service_name: input.service_name,
    is_express: input.is_express,
    quantity: input.quantity,
    unit_price: input.unit_price,
    express_fee: input.express_fee,
    total_price: input.total_price,
    notes: input.notes,
    status: 'pending' as OrderStatus,
  };

  const { data, error } = await client
    .from(ORDERS_TABLE)
    .insert(payload)
    .select(ORDER_COLUMNS)
    .single();

  if (error || !data) {
    throw new Error('Pesanan belum tersimpan ke Supabase. Data isian kamu tetap aman, silakan coba kirim ulang.');
  }

  return data as OrderRecord;
}

/**
 * Memperbarui status satu pesanan dengan validasi nilai status yang diizinkan.
 */
export async function updateOrderStatus(
  orderId: string,
  nextStatus: OrderStatus
): Promise<OrderRecord> {
  if (!ORDER_STATUS_LIST.includes(nextStatus)) {
    throw new Error('Status pesanan tidak dikenali.');
  }

  const client = ensureClient();
  const { data, error } = await client
    .from(ORDERS_TABLE)
    .update({ status: nextStatus })
    .eq('id', orderId)
    .select(ORDER_COLUMNS)
    .single();

  if (error || !data) {
    throw new Error('Gagal memperbarui status pesanan. Status dikembalikan ke nilai semula.');
  }

  return data as OrderRecord;
}
