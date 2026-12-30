// Bagian tabel riwayat pesanan dengan filter status, waktu WIB, dan pembaruan status admin.

import { AlertCircle, ClipboardList, RefreshCw } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ORDER_STATUS_LIST,
  ORDER_STATUSES,
  STATUS_FILTER_OPTIONS,
  type OrderStatus,
} from '../config.ts';
import { formatDisplayPhone, formatRupiah, formatWibTimestamp } from '../lib/format.ts';
import type { OrderRecord } from '../lib/types.ts';
import { OrderStatusLabel } from './OrderStatusLabel.tsx';

interface OrderHistoryProps {
  orders: OrderRecord[];
  isConfigured: boolean;
  isLoading: boolean;
  loadError: string | null;
  updatingOrderId: string | null;
  statusUpdateError: string | null;
  onRefresh: () => void;
  onChangeStatus: (orderId: string, nextStatus: OrderStatus) => Promise<void>;
}

export function OrderHistory({
  orders,
  isConfigured,
  isLoading,
  loadError,
  updatingOrderId,
  statusUpdateError,
  onRefresh,
  onChangeStatus,
}: OrderHistoryProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | OrderStatus>('all');

  const filteredOrders = useMemo(() => {
    if (selectedFilter === 'all') {
      return orders;
    }
    return orders.filter((order) => order.status === selectedFilter);
  }, [orders, selectedFilter]);

  return (
    <section
      id="riwayat"
      aria-labelledby="judul-riwayat"
      className="scroll-mt-24 pt-12 pb-24 lg:pb-12"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id="judul-riwayat" className="text-lg font-semibold text-neutral-900">
            Riwayat Pesanan
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Daftar pesanan tersimpan di Supabase lengkap dengan waktu WIB.
          </p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading || !isConfigured}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition-colors duration-150 ease-out hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap motion-reduce:transition-none"
        >
          <RefreshCw
            className={`h-4 w-4 ${isLoading ? 'animate-spin motion-reduce:animate-none' : ''}`}
            aria-hidden="true"
          />
          <span>{isLoading ? 'Memuat…' : 'Segarkan'}</span>
        </button>
      </div>

      {/* Filter interaktif status pesanan */}
      <div
        className="mt-6 flex items-center gap-1 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Filter status pesanan"
      >
        {STATUS_FILTER_OPTIONS.map((option) => {
          const isActive = selectedFilter === option.value;
          const count =
            option.value === 'all'
              ? orders.length
              : orders.filter((item) => item.status === option.value).length;

          return (
            <button
              key={option.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedFilter(option.value)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 whitespace-nowrap motion-reduce:transition-none ${
                isActive
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-700'
                  : 'bg-white text-neutral-600 border border-neutral-200 hover:text-neutral-900'
              }`}
            >
              <span>{option.label}</span>
              <span className="tabular-nums text-sm opacity-80">{count}</span>
            </button>
          );
        })}
      </div>

      {statusUpdateError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{statusUpdateError}</span>
        </div>
      )}

      <div className="mt-4 overflow-hidden rounded-2xl bg-white border border-neutral-200">
        {!isConfigured ? (
          <div className="flex flex-col items-start gap-2 px-6 py-8">
            <div className="flex items-center gap-2 text-amber-800 font-medium text-base">
              <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Supabase belum terhubung</span>
            </div>
            <p className="text-sm text-neutral-600 max-w-xl">
              Isi variabel VITE_SUPABASE_URL dan VITE_SUPABASE_PUBLISHABLE_KEY pada pengaturan environment, lalu jalankan berkas supabase/schema.sql di proyek Supabase kamu.
            </p>
          </div>
        ) : loadError ? (
          <div className="flex flex-col items-start gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3 text-red-800">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="text-sm font-medium">{loadError}</p>
            </div>
            <button
              type="button"
              onClick={onRefresh}
              className="min-h-[44px] shrink-0 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm font-medium text-neutral-900 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 whitespace-nowrap"
            >
              Coba Lagi
            </button>
          </div>
        ) : isLoading && orders.length === 0 ? (
          <div className="flex items-center gap-3 px-6 py-8 text-sm text-neutral-600">
            <RefreshCw
              className="h-4 w-4 animate-spin motion-reduce:animate-none"
              aria-hidden="true"
            />
            <span>Memuat riwayat pesanan…</span>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 px-6 py-12 text-center">
            <ClipboardList className="h-8 w-8 text-neutral-400" aria-hidden="true" />
            <p className="text-base font-medium text-neutral-900">
              {orders.length === 0
                ? 'Belum ada pesanan masuk'
                : 'Tidak ada pesanan pada status ini'}
            </p>
            <p className="text-sm text-neutral-600">
              {orders.length === 0
                ? 'Pesanan baru yang kamu kirim akan langsung tampil di sini.'
                : 'Pilih tab Semua untuk melihat seluruh pesanan.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-neutral-200 bg-neutral-50 text-sm font-medium text-neutral-600">
                  <th scope="col" className="px-4 py-3">
                    Pelanggan
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Layanan
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Total
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Waktu
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Ubah Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-sm">
                {filteredOrders.map((order) => {
                  const isUpdating = updatingOrderId === order.id;

                  return (
                    <tr key={order.id} className="align-top text-neutral-900">
                      <td className="px-4 py-4">
                        <div className="font-medium text-neutral-900">
                          {order.customer_name}
                        </div>
                        <div className="mt-0.5 text-neutral-600 tabular-nums">
                          <span>#{order.id.slice(0, 8).toUpperCase()}</span>
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span>{formatDisplayPhone(order.customer_phone)}</span>
                        </div>
                        {order.notes && (
                          <p className="mt-1 text-neutral-600 max-w-xs">
                            {order.notes}
                          </p>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        <div className="font-medium text-neutral-900">
                          {order.service_name}
                        </div>
                        <div className="mt-0.5 text-neutral-600 tabular-nums">
                          <span>{order.quantity} pasang</span>
                          <span className="mx-1.5" aria-hidden="true">
                            ·
                          </span>
                          <span>{order.is_express ? 'Express' : 'Standar'}</span>
                        </div>
                      </td>

                      <td className="px-4 py-4 text-right font-semibold tabular-nums whitespace-nowrap">
                        {formatRupiah(order.total_price)}
                      </td>

                      <td className="px-4 py-4 text-neutral-600 tabular-nums whitespace-nowrap">
                        {formatWibTimestamp(order.created_at)}
                      </td>

                      <td className="px-4 py-4">
                        <OrderStatusLabel status={order.status} />
                      </td>

                      <td className="px-4 py-4">
                        <label className="sr-only" htmlFor={`status-${order.id}`}>
                          Ubah status pesanan {order.customer_name}
                        </label>
                        <select
                          id={`status-${order.id}`}
                          value={order.status}
                          disabled={isUpdating}
                          onChange={(event) =>
                            void onChangeStatus(order.id, event.target.value as OrderStatus)
                          }
                          className="min-h-[44px] w-full min-w-[140px] rounded-xl border border-neutral-200 bg-white px-3 py-2 text-base text-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {ORDER_STATUS_LIST.map((statusOption) => (
                            <option key={statusOption} value={statusOption}>
                              {ORDER_STATUSES[statusOption].label}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
