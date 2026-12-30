// Komponen pemilihan paket layanan tunggal, jumlah pasang sepatu, dan opsi Express Delivery.

import { Check, Minus, Plus, Zap } from 'lucide-react';
import type { RefObject } from 'react';
import {
  EXPRESS_ADDON,
  QUANTITY_LIMITS,
  SERVICES,
  type ServiceCode,
} from '../config.ts';
import { formatRupiah } from '../lib/format.ts';

interface ServiceSelectorProps {
  selectedServiceCode: ServiceCode;
  isExpress: boolean;
  quantity: number;
  quantityError?: string;
  quantityInputRef: RefObject<HTMLInputElement | null>;
  onSelectService: (code: ServiceCode) => void;
  onToggleExpress: (checked: boolean) => void;
  onChangeQuantity: (value: number) => void;
}

export function ServiceSelector({
  selectedServiceCode,
  isExpress,
  quantity,
  quantityError,
  quantityInputRef,
  onSelectService,
  onToggleExpress,
  onChangeQuantity,
}: ServiceSelectorProps) {
  const handleDecrement = () => {
    onChangeQuantity(Math.max(QUANTITY_LIMITS.min, quantity - 1));
  };

  const handleIncrement = () => {
    onChangeQuantity(Math.min(QUANTITY_LIMITS.max, quantity + 1));
  };

  const handleInputChange = (raw: string) => {
    const cleaned = raw.replace(/\D/g, '');
    if (!cleaned) {
      onChangeQuantity(0);
      return;
    }
    const parsed = Number.parseInt(cleaned, 10);
    if (Number.isFinite(parsed)) {
      onChangeQuantity(Math.min(99, parsed));
    }
  };

  return (
    <div className="space-y-6">
      {/* Pilihan Paket Layanan Tunggal */}
      <fieldset>
        <legend className="text-lg font-semibold text-neutral-900">
          Pilih Layanan
        </legend>
        <p className="mt-1 text-sm text-neutral-600">
          Tarif berlaku untuk satu pasang sepatu.
        </p>

        <div className="mt-3 space-y-3">
          {SERVICES.map((service) => {
            const isSelected = selectedServiceCode === service.code;

            return (
              <label
                key={service.code}
                className={`flex min-h-[44px] cursor-pointer items-start justify-between gap-4 rounded-2xl border p-4 transition-colors duration-150 ease-out focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-emerald-700 motion-reduce:transition-none ${
                  isSelected
                    ? 'border-emerald-700 bg-emerald-50'
                    : 'border-neutral-200 bg-white hover:bg-neutral-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="radio"
                    name="service_code"
                    value={service.code}
                    checked={isSelected}
                    onChange={() => onSelectService(service.code)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      isSelected
                        ? 'border-emerald-700 bg-emerald-700 text-white'
                        : 'border-neutral-400 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="h-3.5 w-3.5" />}
                  </span>
                  <div>
                    <span className="block text-base font-semibold text-neutral-900">
                      {service.name}
                    </span>
                    <span className="mt-1 block text-sm text-neutral-600">
                      {service.description}
                    </span>
                    <span className="mt-1 block text-sm text-neutral-600">
                      Estimasi {service.estimatedDuration}
                    </span>
                  </div>
                </div>

                <span className="shrink-0 text-base font-semibold text-neutral-900 tabular-nums whitespace-nowrap">
                  {formatRupiah(service.price)}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Tambahan Express Delivery */}
      <div>
        <h2 className="text-lg font-semibold text-neutral-900">
          Layanan Tambahan
        </h2>

        <label
          className={`mt-3 flex min-h-[44px] cursor-pointer items-start justify-between gap-4 rounded-2xl border p-4 transition-colors duration-150 ease-out focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-emerald-700 motion-reduce:transition-none ${
            isExpress
              ? 'border-emerald-700 bg-emerald-50'
              : 'border-neutral-200 bg-white hover:bg-neutral-50'
          }`}
        >
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              name="is_express"
              checked={isExpress}
              onChange={(event) => onToggleExpress(event.target.checked)}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                isExpress
                  ? 'border-emerald-700 bg-emerald-700 text-white'
                  : 'border-neutral-400 bg-white'
              }`}
            >
              {isExpress && <Check className="h-3.5 w-3.5" />}
            </span>
            <div>
              <span className="flex items-center gap-1.5 text-base font-semibold text-neutral-900">
                <Zap className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>{EXPRESS_ADDON.name}</span>
              </span>
              <span className="mt-1 block text-sm text-neutral-600">
                {EXPRESS_ADDON.description}
              </span>
              <span className="mt-1 block text-sm text-neutral-600">
                Estimasi selesai {EXPRESS_ADDON.estimatedDuration}
              </span>
            </div>
          </div>

          <span className="shrink-0 text-base font-semibold text-neutral-900 tabular-nums whitespace-nowrap">
            +{formatRupiah(EXPRESS_ADDON.price)}
          </span>
        </label>
      </div>

      {/* Pengatur Jumlah Pasang Sepatu */}
      <div className="rounded-2xl bg-white border border-neutral-200 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <label
              htmlFor="quantity"
              className="block text-base font-semibold text-neutral-900"
            >
              Jumlah Pasang
            </label>
            <p className="mt-0.5 text-sm text-neutral-600">
              Isi antara {QUANTITY_LIMITS.min} sampai {QUANTITY_LIMITS.max} pasang.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDecrement}
              disabled={quantity <= QUANTITY_LIMITS.min}
              aria-label="Kurangi jumlah pasang"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 transition-colors duration-150 ease-out hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>

            <input
              ref={quantityInputRef}
              id="quantity"
              name="quantity"
              type="text"
              inputMode="numeric"
              value={quantity === 0 ? '' : String(quantity)}
              onChange={(event) => handleInputChange(event.target.value)}
              aria-invalid={Boolean(quantityError)}
              aria-describedby={quantityError ? 'quantity-error' : undefined}
              className="min-h-[44px] w-20 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-center text-base font-semibold text-neutral-900 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            />

            <button
              type="button"
              onClick={handleIncrement}
              disabled={quantity >= QUANTITY_LIMITS.max}
              aria-label="Tambah jumlah pasang"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 transition-colors duration-150 ease-out hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {quantityError && (
          <p id="quantity-error" role="alert" className="mt-2 text-sm text-red-800">
            {quantityError}
          </p>
        )}
      </div>
    </div>
  );
}
