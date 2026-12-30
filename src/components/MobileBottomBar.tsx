// Bar bawah ringkas khusus layar ponsel agar total harga dan tombol WhatsApp selalu terlihat.

import { Loader2, MessageCircle } from 'lucide-react';
import { formatRupiah } from '../lib/format.ts';

interface MobileBottomBarProps {
  totalPrice: number;
  isSubmitting: boolean;
  onSubmitOrder: () => void;
}

export function MobileBottomBar({
  totalPrice,
  isSubmitting,
  onSubmitOrder,
}: MobileBottomBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-neutral-200 bg-white px-4 py-2.5 lg:hidden shadow-[0_-4px_16px_rgba(0,0,0,0.06)]">
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <div className="min-w-0">
          <span className="block text-sm text-neutral-600 leading-tight">
            Total Estimasi
          </span>
          <span className="block text-lg font-semibold text-neutral-900 tabular-nums leading-tight">
            {formatRupiah(totalPrice)}
          </span>
        </div>

        <button
          type="button"
          onClick={onSubmitOrder}
          disabled={isSubmitting}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 ease-out hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-70 whitespace-nowrap motion-reduce:transition-none"
        >
          {isSubmitting ? (
            <>
              <Loader2
                className="h-4 w-4 animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span>Menyimpan…</span>
            </>
          ) : (
            <>
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Pesan via WhatsApp</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
