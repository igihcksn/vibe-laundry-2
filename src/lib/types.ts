// Tipe data pesanan yang dipakai di logika perhitungan, Supabase, dan tampilan.

import type { OrderStatus, ServiceCode } from '../config.ts';

export interface OrderRecord {
  id: string;
  customer_name: string;
  customer_phone: string;
  service_code: ServiceCode;
  service_name: string;
  is_express: boolean;
  quantity: number;
  unit_price: number;
  express_fee: number;
  total_price: number;
  notes: string;
  status: OrderStatus;
  created_at: string;
}

export interface CreateOrderInput {
  customer_name: string;
  customer_phone: string;
  service_code: ServiceCode;
  service_name: string;
  is_express: boolean;
  quantity: number;
  unit_price: number;
  express_fee: number;
  total_price: number;
  notes: string;
}

export interface OrderFormValues {
  customerName: string;
  customerPhone: string;
  notes: string;
}

export type OrderFormField = 'customerName' | 'customerPhone' | 'quantity' | 'notes';

export type OrderFormErrors = Partial<Record<OrderFormField, string>>;
