// Panel ringkasan harga sticky dengan tombol utama WhatsApp, error simpan, dan tautan cadangan.

import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { useState } from 'react';
import { formatRupiah } from '../lib/format.ts';
import type { PriceCalculationResult } from '../lib/pricing.ts';

export interface SubmittedOrderReceipt {
  orderId: string;
  totalPrice: number;
  whatsAppUrl: string;
  whatsAppMessage: string;
  popupBlocked: boolean;
}

interface PriceSummaryProps {
  price: PriceCalculationResult;
  isSubmitting: boolean;
  isSupabaseConfigured: boolean;
  submitError: string | null;
  receipt: SubmittedOrderReceipt | null;
  onSubmitOrder: () => void;
}

export function PriceSummary({
  price,
  isSubmitting,
  isSupabaseConfigured,
  submitError,
  receipt,
  onSubmitOrder,
}: PriceSummaryProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyMessage = async () => {
    if (!receipt) {
      return;
    }
    try {
      await navigator.clipboard.writeText(receipt.whatsAppMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <aside
      aria-label="Ringkasan harga"
      className="lg:sticky lg:top-24 rounded-2xl border border-neutral-200 bg-white p-6"
    >
      <h2 className="text-lg font-semibold text-neutral-900">
        Ringkasan Harga
      </h2>

      <dl className="mt-4 space-y-3 border-b border-neutral-200 pb-4 text-sm">
        <div className="flex items-start justify-between gap-4">
          <dt className="text-neutral-600">
            {price.serviceName} ({price.quantity} pasang)
          </dt>
          <dd className="font-medium text-neutral-900 tabular-nums whitespace-nowrap">
            {formatRupiah(price.serviceSubtotal)}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dt className="text-neutral-600">
            Express Delivery {price.isExpress ? `(${price.quantity} pasang)` : ''}
          </dt>
          <dd className="font-medium text-neutral-900 tabular-nums whitespace-nowrap">
            {price.isExpress ? formatRupiah(price.expressSubtotal) : 'Tidak dipilih'}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dt className="text-neutral-600">Estimasi selesai</dt>
          <dd className="font-medium text-neutral-900 whitespace-nowrap">
            {price.estimatedDuration}
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex items-baseline justify-between gap-4">
        <span className="text-base font-medium text-neutral-900">
          Total Estimasi
        </span>
        <span className="text-3xl font-semibold tracking-tight text-neutral-900 tabular-nums whitespace-nowrap">
          {formatRupiah(price.totalPrice)}
        </span>
      </div>

      <button
        type="button"
        onClick={onSubmitOrder}
        disabled={isSubmitting}
        className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-base font-semibold text-white transition-colors duration-150 ease-out hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:transition-none"
      >
        {isSubmitting ? (
          <>
            <Loader2
              className="h-5 w-5 animate-spin motion-reduce:animate-none"
              aria-hidden="true"
            />
            <span>Menyimpan…</span>
          </>
        ) : (
          <>
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Pesan via WhatsApp</span>
          </>
        )}
      </button>

      {!isSupabaseConfigured && (
        <p className="mt-3 text-sm text-amber-800">
          Konfigurasi Supabase belum diisi sehingga penyimpanan pesanan belum aktif.
        </p>
      )}

      {submitError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl bg-red-50 px-3.5 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{submitError}</span>
        </div>
      )}

      {receipt && (
        <div
          role="status"
          aria-live="polite"
          className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <div className="flex items-start gap-2 font-semibold text-emerald-800">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Pesanan #{receipt.orderId.slice(0, 8).toUpperCase()} tersimpan ({formatRupiah(receipt.totalPrice)}).
            </span>
          </div>
          <p className="mt-1.5 text-emerald-900">
            {receipt.popupBlocked
              ? 'Browser memblokir jendela baru. Tekan tautan di bawah untuk membuka WhatsApp.'
              : 'Jika tab WhatsApp belum terbuka otomatis, gunakan tautan langsung di bawah ini.'}
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={receipt.whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 whitespace-nowrap"
            >
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Buka WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => void handleCopyMessage()}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-emerald-700 bg-white px-4 py-2 text-sm font-medium text-emerald-800 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Salin Pesan</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
